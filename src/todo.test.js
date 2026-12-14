import {
  createTask,
  toggleTask,
  addTask,
  removeTask,
  findTask,
  countActive,
  summarizeTasks,
  loadTasks,
  scheduleAutosave,
} from "./todo";

describe("createTask", () => {
  test("создаёт активную задачу", () => {
    expect(createTask("Хлеб")).toEqual({ title: "Хлеб", done: false });
  });

  test.each([[""], [null], [undefined]])(
    "бросает ошибку на входе %p",
    (bad) => {
      expect(() => createTask(bad)).toThrow("Название задачи обязательно");
    }
  );
});

describe("toggleTask", ()=> {
  test("возвращает копию задачи с инвертированным статусом", () => {
    const task = { title: "Купить хлеб", done: false };
    const result = toggleTask(task);

    expect(result).toEqual({ title: "Купить хлеб", done: true });
    expect(result).not.toBe(task);
    expect(task.done).toBe(false);
  });

  test("переключает выполненную задачу обратно в активную", () => {
    expect(toggleTask({ title: "Купить хлеб", done: true })).toEqual({
      title: "Купить хлеб",
      done: false,
    });
  });
  
})

describe("addTask",()=> {
  test("возвращает новый массив с добавленной задачей", () => {
    const tasks = [{ title: "Хлеб", done: false }];
    const result = addTask(tasks, "Молоко");

    expect(result).toEqual([
      { title: "Хлеб", done: false },
      { title: "Молоко", done: false },
    ]);
    expect(result).not.toBe(tasks);
    expect(tasks).toEqual([{ title: "Хлеб", done: false }]);
  });

  test("не добавляет задачу с пустым названием", () => {
    expect(() => addTask([], "")).toThrow("Название задачи обязательно");
  });
})

describe("removeTask", ()=> {
  test("возвращает новый массив без задачи с указанным названием", () => {
    const tasks = [
      { title: "Хлеб", done: false },
      { title: "Молоко", done: false },
    ];
    const result = removeTask(tasks, "Хлеб");

    expect(result).toEqual([{ title: "Молоко", done: false }]);
    expect(result).not.toBe(tasks);
    expect(tasks).toHaveLength(2);
  });

  test("оставляет список без изменений, если задача не найдена", () => {
    const tasks = [{ title: "Хлеб", done: false }];
    expect(removeTask(tasks, "Каша")).toEqual(tasks);
  });
})

describe("findTask", () => {
  test("возвращает задачу с этим названием или undefined", () => {
    const tasks = [
      { title: "Хлеб", done: false },
      { title: "Молоко", done: false },
    ];
    const result = findTask(tasks, "Хлеб");
    expect(result).toEqual({ title: "Хлеб", done: false });
    expect(findTask(tasks, "Каша")).toBeUndefined();
    expect(findTask([], "Хлеб")).toBeUndefined();
  });
});

describe("countActive", ()=> {
  test("вернуть число невыполненных задач", ()=> {
    const tasks = [
      {title:"Хлеб", done: false},
      {title:"Молоко", done: true},
      {title:"Каша", done: false}
    ]

    expect(countActive(tasks)).toBe(2)
    expect(countActive([])).toBe(0);
    expect(countActive([{ title: "Молоко", done: true }])).toBe(0);
  });
})

describe("summarizeTasks", ()=> {
  test("вернуть объект { total, active, done, titles }", ()=> {
    const tasks = [
      { title: "Хлеб", done: false },
      { title: "Молоко", done: true },
      { title: "Каша", done: false }
    ]
    expect(summarizeTasks(tasks)).toMatchSnapshot();
  });

  test("возвращает корректную статистику для пустого списка", () => {
    expect(summarizeTasks([])).toEqual({
      total: 0,
      active: 0,
      done: 0,
      titles: [],
    });
  });
})

describe("loadTasks", ()=> {
  test("взять api.fetchTitles() -> массив названий,вернуть массив задач", async ()=> {
    const api = {
      fetchTitles: jest.fn().mockResolvedValue(["Хлеб", "Молоко"])
    }
    const result = await loadTasks(api)
    expect(result).toEqual([
      { title: "Хлеб", done: false },
      { title: "Молоко", done: false }
    ])
    expect(api.fetchTitles).toHaveBeenCalledTimes(1)
  })
  test("Ошибку сети пробросить", async() => {
    const api = {
      fetchTitles: jest.fn().mockRejectedValue(new Error("Ошибка сети"))
    }
    await expect(loadTasks(api)).rejects.toThrow("Ошибка сети");
  });

  test("возвращает пустой массив, если API не нашёл задач", async () => {
    const api = { fetchTitles: jest.fn().mockResolvedValue([]) };

    await expect(loadTasks(api)).resolves.toEqual([]);
  });
})

afterEach(() => {
  jest.useRealTimers();
});

describe("scheduleAutosave", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  test("запланировать storage.save(tasks) через delay мс", () => {
    const storage = { save: jest.fn() };
    const tasks = [{ title: "Хлеб", done: false }];

    const timerId = scheduleAutosave(storage, tasks, 500);

    expect(timerId).toBeDefined();
    expect(storage.save).not.toHaveBeenCalled();

    jest.advanceTimersByTime(500);

    expect(storage.save).toHaveBeenCalledTimes(1);
    expect(storage.save).toHaveBeenCalledWith(tasks);
  });

  test("использовать задержку по умолчанию 1000 мс", () => {
    const storage = { save: jest.fn() };
    const tasks = [{ title: "Хлеб", done: false }];

    scheduleAutosave(storage, tasks);

    jest.advanceTimersByTime(999);
    expect(storage.save).not.toHaveBeenCalled();

    jest.advanceTimersByTime(1);
    expect(storage.save).toHaveBeenCalledWith(tasks);
  });
});
