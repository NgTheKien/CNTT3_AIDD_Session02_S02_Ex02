const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');
const USAGE = 'Cách dùng: node todo.js add "<tên việc>" [--due YYYY-MM-DD] | list | done <số> | rename <số> "<tên mới>" | delete <số>';

class UserError extends Error {}

function load() {
  if (!fs.existsSync(DATA_FILE)) {
    return { nextId: 1, tasks: [] };
  }
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function save(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n');
}

function cleanTitle(text) {
  const title = (text || '').trim();
  if (title === '') {
    throw new UserError('Tên việc không được rỗng.');
  }
  return title;
}

function parseId(text) {
  if (typeof text !== 'string' || !/^\d+$/.test(text)) {
    throw new UserError(`Số việc không hợp lệ: ${text === undefined ? '(thiếu)' : text}`);
  }
  return Number(text);
}

// Kiểm hạn bằng chuỗi, không qua Date, nên không lệch theo múi giờ của máy.
function checkDue(text) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text || '');
  if (match) {
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const leap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    const days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (month >= 1 && month <= 12 && day >= 1 && day <= days[month - 1]) {
      return text;
    }
  }
  throw new UserError(`Hạn không hợp lệ: ${text === undefined ? '(thiếu)' : text}. Cần dạng YYYY-MM-DD.`);
}

function parseAddArgs(args) {
  const words = [];
  let due = null;
  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === '--due') {
      due = checkDue(args[i + 1]);
      i += 1;
    } else {
      words.push(args[i]);
    }
  }
  return { title: cleanTitle(words.join(' ')), due };
}

function findTask(data, id) {
  const task = data.tasks.find(t => t.id === id);
  if (!task) {
    throw new UserError(`Không có việc #${id}`);
  }
  return task;
}

function formatLine(t) {
  const line = `#${t.id} [${t.done ? 'x' : ' '}] ${t.title}`;
  return t.due ? `${line} (hạn ${t.due})` : line;
}

const commands = {
  add(args) {
    const { title, due } = parseAddArgs(args);
    const data = load();
    const task = { id: data.nextId, title, done: false };
    if (due) {
      task.due = due;
    }
    data.nextId += 1;
    data.tasks.push(task);
    save(data);
    return `Đã thêm #${task.id}: ${task.title}`;
  },
  list() {
    const data = load();
    if (data.tasks.length === 0) {
      return 'Chưa có việc nào.';
    }
    return data.tasks.slice().sort((a, b) => a.id - b.id).map(formatLine).join('\n');
  },
  done(args) {
    const data = load();
    const task = findTask(data, parseId(args[0]));
    task.done = true;
    save(data);
    return `Đã xong #${task.id}: ${task.title}`;
  },
  rename(args) {
    const id = parseId(args[0]);
    const title = cleanTitle(args.slice(1).join(' '));
    const data = load();
    const task = findTask(data, id);
    task.title = title;
    save(data);
    return `Đã đổi tên #${task.id}: ${task.title}`;
  },
  delete(args) {
    const id = parseId(args[0]);
    const data = load();
    const index = data.tasks.findIndex(t => t.id === id);
    if (index === -1) {
      throw new UserError(`Không có việc #${id}`);
    }
    const [task] = data.tasks.splice(index, 1);
    save(data);
    return `Đã xóa #${task.id}: ${task.title}`;
  },
};

function main(argv) {
  const [name, ...args] = argv;
  if (!Object.prototype.hasOwnProperty.call(commands, name)) {
    console.error(USAGE);
    return 1;
  }
  try {
    console.log(commands[name](args));
    return 0;
  } catch (err) {
    if (err instanceof UserError) {
      console.error(err.message);
      return 1;
    }
    throw err;
  }
}

process.exitCode = main(process.argv.slice(2));
