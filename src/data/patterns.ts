import type { Pattern } from '../types';

export const patterns: Pattern[] = [
  // --- Creational (创建型) ---
  {
    id: 'singleton',
    name: '单例模式',
    englishName: 'Singleton',
    type: 'creational',
    description: '保证一个类仅有一个实例，并提供一个访问它的全局访问点。',
    analogy: '就像你的电脑任务管理器，无论你点开多少次，永远只会弹出一个窗口。如果每次都新建一个任务管理器，那谁来管理任务管理器呢？再比如国家的总统，一个国家同一时间只能有一个。',
    scenario: '当类只能有一个实例而且客户可以从一个众所周知的访问点访问它时。例如：数据库连接池、全局配置对象、日志记录器、前端的状态管理 Store (如 Redux/Vuex)。',
    code: `class Singleton {
  private static instance: Singleton;

  // 构造函数必须是私有的，防止外部通过 new 创建
  private constructor() { }

  public static getInstance(): Singleton {
    if (!Singleton.instance) {
      Singleton.instance = new Singleton();
    }
    return Singleton.instance;
  }

  public logic() {
    console.log("我是独一无二的实例");
  }
}

const s1 = Singleton.getInstance();
const s2 = Singleton.getInstance();
console.log(s1 === s2); // true`,
    explanation: '通过私有构造函数和静态方法 `getInstance` 控制实例的创建。第一次调用时创建实例，后续调用直接返回该实例。'
  },
  {
    id: 'factory-method',
    name: '工厂方法模式',
    englishName: 'Factory Method',
    type: 'creational',
    description: '定义一个用于创建对象的接口，让子类决定实例化哪一个类。',
    analogy: '就像你去物流公司发货，你不需要知道卡车是怎么造出来的，也不用管是海运还是空运。你只需要把货给物流中心（工厂），他们会根据货物情况决定用卡车（具体产品A）还是飞机（具体产品B）运输。',
    scenario: '当一个类不知道它所必须创建的对象的类的时候。例如：跨平台 UI 库，在 Windows 上创建 Windows 风格按钮，在 Mac 上创建 Mac 风格按钮。',
    code: `interface Transport {
  deliver(): void;
}

class Truck implements Transport {
  deliver() { console.log("卡车运输"); }
}

class Ship implements Transport {
  deliver() { console.log("轮船运输"); }
}

abstract class Logistics {
  // 工厂方法
  public abstract createTransport(): Transport;

  public planDelivery() {
    const transport = this.createTransport();
    transport.deliver();
  }
}

class RoadLogistics extends Logistics {
  public createTransport(): Transport {
    return new Truck();
  }
}

new RoadLogistics().planDelivery();`,
    explanation: '`Logistics` 类定义了 `createTransport` 抽象方法，具体由 `RoadLogistics` 子类实现。客户端代码只依赖抽象的 `Logistics` 和 `Transport`，不依赖具体的 `Truck` 类。'
  },
  {
    id: 'abstract-factory',
    name: '抽象工厂模式',
    englishName: 'Abstract Factory',
    type: 'creational',
    description: '提供一个接口，用于创建相关或依赖对象的家族，而不需要指定具体类。',
    analogy: '就像家具城，你买一套家具，如果买“中式风格”，桌子椅子都是红木的；如果买“北欧风格”，桌子椅子都是白色的。你不需要单独挑每一个配件，工厂给你打包好了。',
    scenario: '当系统需要独立于它的产品的创建、组合和表示时。例如：UI 主题切换，Light Theme 提供白色按钮和黑色文字，Dark Theme 提供黑色按钮和白色文字。',
    code: `interface Button { render(): void; }
interface Checkbox { render(): void; }

interface GUIFactory {
  createButton(): Button;
  createCheckbox(): Checkbox;
}

class WinFactory implements GUIFactory {
  createButton(): Button { return new WinButton(); }
  createCheckbox(): Checkbox { return new WinCheckbox(); }
}

class MacFactory implements GUIFactory {
  createButton(): Button { return new MacButton(); }
  createCheckbox(): Checkbox { return new MacCheckbox(); }
}

// 客户端代码只通过抽象接口工作
function client(factory: GUIFactory) {
  const button = factory.createButton();
  const checkbox = factory.createCheckbox();
  button.render();
  checkbox.render();
}`,
    explanation: '`GUIFactory` 定义了一组相关的产品（按钮、复选框）。`WinFactory` 和 `MacFactory` 分别生产 Windows 风格和 Mac 风格的产品族。'
  },
  {
    id: 'builder',
    name: '建造者模式',
    englishName: 'Builder',
    type: 'creational',
    description: '将一个复杂对象的构建与它的表示分离，使得同样的构建过程可以创建不同的表示。',
    analogy: '就像去赛百味点三明治，你不需要一次性告诉店员所有配料。你可以先选面包，然后加火腿，再加生菜，最后加酱。同样的步骤，可以做出完全不同的三明治。',
    scenario: '当创建复杂对象的算法应该独立于该对象的组成部分以及它们的装配方式时。例如：生成复杂的 SQL 查询语句，或者创建带有大量可选参数的对象。',
    code: `class Burger {
  // ...有很多属性
}

class BurgerBuilder {
  private burger: Burger;
  constructor() { this.burger = new Burger(); }

  addCheese() { /* ... */ return this; }
  addPepperoni() { /* ... */ return this; }
  addLettuce() { /* ... */ return this; }

  build(): Burger { return this.burger; }
}

const myBurger = new BurgerBuilder()
  .addCheese()
  .addLettuce()
  .build();`,
    explanation: '`BurgerBuilder` 提供了一系列方法来逐步配置 `Burger` 对象，最后通过 `build()` 方法返回构建好的对象。这种链式调用非常清晰。'
  },
  {
    id: 'prototype',
    name: '原型模式',
    englishName: 'Prototype',
    type: 'creational',
    description: '用原型实例指定创建对象的种类，并且通过拷贝这些原型创建新的对象。',
    analogy: '就像细胞分裂，一个细胞通过自身复制变成两个完全一样的细胞。不需要重新从原子开始组装一个新细胞。或者像 Word 文档的“另存为”，基于一个模板快速创建新文档。',
    scenario: '当一个系统应该独立于它的产品创建、构成和表示时。例如：对象创建成本高（如数据库查询结果），或者需要保存对象状态快照（如撤销操作）。',
    code: `interface Prototype {
  clone(): Prototype;
}

class ConcretePrototype implements Prototype {
  public field: number;

  constructor(field: number) {
    this.field = field;
  }

  public clone(): this {
    // 浅拷贝或深拷贝
    const clone = Object.create(this);
    clone.field = this.field;
    return clone;
  }
}

const p1 = new ConcretePrototype(10);
const p2 = p1.clone();`,
    explanation: '通过 `clone()` 方法复制自身，避免了昂贵的重新初始化过程。'
  },

  // --- Structural (结构型) ---
  {
    id: 'adapter',
    name: '适配器模式',
    englishName: 'Adapter',
    type: 'structural',
    description: '将一个类的接口转换成客户希望的另外一个接口。',
    analogy: '出国旅行用的电源插头转换器。美国的插座是三孔扁的，你的充电器是两孔圆的，插不进去。适配器（转换头）的一头插进墙里，另一头让你插充电器，完美解决。',
    scenario: '想使用一个已经存在的类，而它的接口不符合你的需求。例如：旧系统接口与新系统不兼容，或者使用第三方库时接口不一致。',
    code: `class Target {
  request() { return "Target: Default behavior"; }
}

class Adaptee {
  specificRequest() { return "Adaptee behavior"; }
}

class Adapter extends Target {
  private adaptee: Adaptee;

  constructor(adaptee: Adaptee) {
    super();
    this.adaptee = adaptee;
  }

  request() {
    return \`Adapter: (TRANSLATED) \${this.adaptee.specificRequest()}\`;
  }
}

const adaptee = new Adaptee();
const adapter = new Adapter(adaptee);
console.log(adapter.request());`,
    explanation: '`Adapter` 类包装了 `Adaptee` 对象，将 `specificRequest` 转换为客户端期望的 `request` 接口。'
  },
  {
    id: 'decorator',
    name: '装饰器模式',
    englishName: 'Decorator',
    type: 'structural',
    description: '动态地给一个对象添加一些额外的职责。',
    analogy: '奶茶加珍珠、加椰果。你买了一杯基础奶茶，想加珍珠就加珍珠，想加椰果就加椰果。加了料之后它还是奶茶，但是功能（口感）增强了。冬天穿衣服也是，穿一件毛衣不够暖，再加一件外套，不需要把毛衣拆了重织。',
    scenario: '在不影响其他对象的情况下，以动态、透明的方式给单个对象添加职责。例如：React 的高阶组件 (HOC)，或者给数据流添加加密、压缩功能。',
    code: `interface Component {
  operation(): string;
}

class ConcreteComponent implements Component {
  operation() { return "ConcreteComponent"; }
}

class Decorator implements Component {
  protected component: Component;

  constructor(component: Component) {
    this.component = component;
  }

  operation() { return this.component.operation(); }
}

class ConcreteDecoratorA extends Decorator {
  operation() {
    return \`ConcreteDecoratorA(\${super.operation()})\`;
  }
}

const simple = new ConcreteComponent();
const decorated = new ConcreteDecoratorA(simple);
console.log(decorated.operation());`,
    explanation: '`ConcreteDecoratorA` 包装了 `Component`，在调用原始方法前后可以添加自定义逻辑。'
  },
  {
    id: 'proxy',
    name: '代理模式',
    englishName: 'Proxy',
    type: 'structural',
    description: '为其他对象提供一种代理以控制对这个对象的访问。',
    analogy: '明星经纪人。你想找明星代言，不能直接给明星打电话，得先找经纪人。经纪人会筛选合作意向，谈好价格，最后才把合同给明星签。经纪人就是明星的代理。',
    scenario: '在访问一个对象时做一些控制。例如：图片懒加载（先显示占位图，等图片加载完再显示真图），权限控制（只有管理员才能调用某些方法），远程代理（RPC）。',
    code: `interface Subject {
  request(): void;
}

class RealSubject implements Subject {
  request() { console.log("RealSubject: Handling request."); }
}

class Proxy implements Subject {
  private realSubject: RealSubject;

  constructor(realSubject: RealSubject) {
    this.realSubject = realSubject;
  }

  request() {
    if (this.checkAccess()) {
      this.realSubject.request();
      this.logAccess();
    }
  }

  private checkAccess() { return true; }
  private logAccess() { console.log("Proxy: Logging access."); }
}

const realSubject = new RealSubject();
const proxy = new Proxy(realSubject);
proxy.request();`,
    explanation: '`Proxy` 控制了对 `RealSubject` 的访问，可以在调用前后添加权限检查、日志记录等逻辑。'
  },
  {
    id: 'facade',
    name: '外观模式',
    englishName: 'Facade',
    type: 'structural',
    description: '为子系统中的一组接口提供一个一致的界面。',
    analogy: '电脑开机键。电脑内部有 CPU、内存、硬盘、风扇等很多复杂的硬件。你开机时不需要分别去启动 CPU、内存...你只需要按一下开机键，它会自动帮你把所有硬件启动好。开机键就是电脑系统的外观。',
    scenario: '当要为一个复杂子系统提供一个简单接口时。例如：jQuery 的 $(selector) 封装了复杂的 DOM 操作；智能家居的一键“离家模式”（关灯、关窗帘、开安防）。',
    code: `class Subsystem1 {
  operation1() { return "Subsystem1: Ready!\\n"; }
  operationN() { return "Subsystem1: Go!\\n"; }
}

class Subsystem2 {
  operation1() { return "Subsystem2: Get ready!\\n"; }
  operationZ() { return "Subsystem2: Fire!"; }
}

class Facade {
  protected subsystem1: Subsystem1;
  protected subsystem2: Subsystem2;

  constructor() {
    this.subsystem1 = new Subsystem1();
    this.subsystem2 = new Subsystem2();
  }

  operation() {
    let result = "Facade initializes subsystems:\\n";
    result += this.subsystem1.operation1();
    result += this.subsystem2.operation1();
    result += "Facade orders subsystems to perform the action:\\n";
    result += this.subsystem1.operationN();
    result += this.subsystem2.operationZ();
    return result;
  }
}

const facade = new Facade();
console.log(facade.operation());`,
    explanation: '`Facade` 类隐藏了子系统的复杂性，提供了一个简单的 `operation` 方法供客户端调用。'
  },
  {
    id: 'bridge',
    name: '桥接模式',
    englishName: 'Bridge',
    type: 'structural',
    description: '将抽象部分与它的实现部分分离，使它们都可以独立地变化。',
    analogy: '遥控器和电视机。遥控器（抽象）可以是红外的、蓝牙的、圆的、方的；电视机（实现）可以是索尼的、三星的。你可以用索尼遥控器控制索尼电视，也可以用万能遥控器控制三星电视。遥控器和电视机可以独立升级换代。',
    scenario: '如果一个系统需要在构件的抽象化角色和具体化角色之间增加更多的灵活性，避免在两个层次上建立静态的继承联系。例如：跨平台图形库，Shape（圆形、方形）和 Color（红色、蓝色）可以独立变化，不需要 RedCircle, BlueCircle, RedSquare... 这么多类。',
    code: `interface Implementation {
  operationImplementation(): string;
}

class ConcreteImplementationA implements Implementation {
  operationImplementation() { return "Platform A"; }
}

class ConcreteImplementationB implements Implementation {
  operationImplementation() { return "Platform B"; }
}

class Abstraction {
  protected implementation: Implementation;

  constructor(implementation: Implementation) {
    this.implementation = implementation;
  }

  operation() {
    return \`Abstraction: Base operation with:\n\${this.implementation.operationImplementation()}\`;
  }
}

const implementation = new ConcreteImplementationA();
const abstraction = new Abstraction(implementation);
console.log(abstraction.operation());`,
    explanation: '`Abstraction` 持有 `Implementation` 的引用，将具体操作委托给实现类。这样抽象部分和实现部分可以独立扩展。'
  },
  {
    id: 'composite',
    name: '组合模式',
    englishName: 'Composite',
    type: 'structural',
    description: '将对象组合成树形结构以表示“部分-整体”的层次结构。',
    analogy: '文件系统。文件夹里可以有文件，也可以有文件夹。你可以对一个文件进行“复制”，也可以对一个文件夹进行“复制”（它会递归复制里面所有的东西）。对于用户来说，操作文件和操作文件夹是一样的。',
    scenario: '想表示对象的部分-整体层次结构，希望用户忽略组合对象与单个对象的不同，统一地使用组合结构中的所有对象。例如：菜单系统、UI 组件树、公司组织架构。',
    code: `abstract class Component {
  abstract operation(): string;
}

class Leaf extends Component {
  operation() { return "Leaf"; }
}

class Composite extends Component {
  protected children: Component[] = [];

  add(component: Component) {
    this.children.push(component);
  }

  operation() {
    const results = [];
    for (const child of this.children) {
      results.push(child.operation());
    }
    return \`Branch(\${results.join("+")})\`;
  }
}

const tree = new Composite();
const branch1 = new Composite();
branch1.add(new Leaf());
branch1.add(new Leaf());
tree.add(branch1);
tree.add(new Leaf());
console.log(tree.operation());`,
    explanation: '`Composite` 类包含一个 `children` 数组，可以存放 `Leaf` 或其他 `Composite`。`operation` 方法会递归调用子组件的操作。'
  },
  
  // --- Behavioral (行为型) ---
  {
    id: 'observer',
    name: '观察者模式',
    englishName: 'Observer',
    type: 'behavioral',
    description: '定义对象间的一种一对多的依赖关系，当一个对象的状态发生改变时，所有依赖于它的对象都得到通知并被自动更新。',
    analogy: '订阅报纸或者微信公众号。你关注了某个公众号（被观察者），一旦它发了新文章（状态改变），你（观察者）手机就会收到推送。你不需要每隔一分钟去刷新看有没有更新。',
    scenario: '当一个对象的改变需要同时改变其它对象，而不知道具体有多少对象有待改变时。例如：DOM 事件监听、Vue/React 的响应式原理、消息队列。',
    code: `interface Observer {
  update(subject: Subject): void;
}

class Subject {
  private observers: Observer[] = [];
  public state: number = 0;

  attach(observer: Observer) {
    this.observers.push(observer);
  }

  notify() {
    for (const observer of this.observers) {
      observer.update(this);
    }
  }

  someLogic() {
    this.state = Math.floor(Math.random() * 10);
    this.notify();
  }
}

class ConcreteObserver implements Observer {
  update(subject: Subject) {
    console.log(\`Observer: Reacted to event. New state: \${subject.state}\`);
  }
}

const subject = new Subject();
const observer1 = new ConcreteObserver();
subject.attach(observer1);
subject.someLogic();`,
    explanation: '`Subject` 维护一个观察者列表，当状态改变时调用 `notify()` 遍历通知所有观察者。'
  },
  {
    id: 'strategy',
    name: '策略模式',
    englishName: 'Strategy',
    type: 'behavioral',
    description: '定义一系列的算法，把它们一个个封装起来，并且使它们可相互替换。',
    analogy: '导航去机场。你可以选择“最快路线”（策略A），也可以选择“不走高速”（策略B），或者“步行模式”（策略C）。这些策略都是为了帮你到达目的地，但是算法不同。你可以根据心情随意切换。',
    scenario: '一个系统需要动态地在几种算法中选择一种。例如：排序算法（冒泡、快排），表单验证（邮箱验证、手机号验证），支付方式（支付宝、微信、信用卡）。',
    code: `interface Strategy {
  doAlgorithm(data: string[]): string[];
}

class Context {
  private strategy: Strategy;

  constructor(strategy: Strategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy: Strategy) {
    this.strategy = strategy;
  }

  doSomeBusinessLogic() {
    const result = this.strategy.doAlgorithm(["a", "b", "c", "d", "e"]);
    console.log(result.join(","));
  }
}

class ConcreteStrategyA implements Strategy {
  doAlgorithm(data: string[]): string[] {
    return data.sort();
  }
}

class ConcreteStrategyB implements Strategy {
  doAlgorithm(data: string[]): string[] {
    return data.reverse();
  }
}

const context = new Context(new ConcreteStrategyA());
context.doSomeBusinessLogic(); // 正序
context.setStrategy(new ConcreteStrategyB());
context.doSomeBusinessLogic(); // 倒序`,
    explanation: '`Context` 持有 `Strategy` 接口，客户端可以在运行时切换具体的策略实现。'
  },
  {
    id: 'state',
    name: '状态模式',
    englishName: 'State',
    type: 'behavioral',
    description: '允许一个对象在其内部状态改变时改变它的行为。对象看起来似乎修改了它的类。',
    analogy: '手机的情景模式。在“响铃模式”下，来电会响铃；在“静音模式”下，来电只会屏幕亮；在“震动模式”下，来电会震动。同一个手机（对象），状态不同，行为也不同。',
    scenario: '一个对象的行为取决于它的状态，并且它必须在运行时刻根据状态改变它的行为。例如：订单状态（待支付、已支付、已发货），TCP 连接状态，游戏角色状态。',
    code: `abstract class State {
  protected context: Context;
  setContext(context: Context) { this.context = context; }
  abstract handle1(): void;
  abstract handle2(): void;
}

class Context {
  private state: State;

  constructor(state: State) {
    this.transitionTo(state);
  }

  transitionTo(state: State) {
    this.state = state;
    this.state.setContext(this);
  }

  request1() { this.state.handle1(); }
  request2() { this.state.handle2(); }
}

class ConcreteStateA extends State {
  handle1() {
    console.log("StateA handles request1.");
    this.context.transitionTo(new ConcreteStateB());
  }
  handle2() { console.log("StateA handles request2."); }
}

class ConcreteStateB extends State {
  handle1() { console.log("StateB handles request1."); }
  handle2() {
    console.log("StateB handles request2.");
    this.context.transitionTo(new ConcreteStateA());
  }
}

const context = new Context(new ConcreteStateA());
context.request1(); // 切换到 StateB
context.request2(); // 切换回 StateA`,
    explanation: '`State` 类定义了特定状态下的行为。`Context` 将请求委托给当前状态对象处理。状态对象可以触发 Context 的状态转换。'
  },
  {
    id: 'command',
    name: '命令模式',
    englishName: 'Command',
    type: 'behavioral',
    description: '将一个请求封装为一个对象，从而使你可用不同的请求对客户进行参数化。',
    analogy: '餐厅点菜。你（Client）把想吃的菜告诉服务员（Invoker），服务员把你点的菜写在一张单子上（Command），然后把单子交给厨师（Receiver）。你不需要直接跟厨师喊话。有了单子，还可以撤单（Undo），或者把单子排队。',
    scenario: '需要对行为进行记录、撤销/重做、事务处理等。例如：文本编辑器的 Copy/Paste/Undo，任务队列。',
    code: `interface Command {
  execute(): void;
}

class SimpleCommand implements Command {
  private payload: string;
  constructor(payload: string) { this.payload = payload; }
  execute() {
    console.log(\`SimpleCommand: Printing (\${this.payload})\`);
  }
}

class Invoker {
  private onStart: Command;
  private onFinish: Command;

  setOnStart(command: Command) { this.onStart = command; }
  setOnFinish(command: Command) { this.onFinish = command; }

  doSomethingImportant() {
    if (this.onStart) this.onStart.execute();
    console.log("Invoker: Doing something really important...");
    if (this.onFinish) this.onFinish.execute();
  }
}

const invoker = new Invoker();
invoker.setOnStart(new SimpleCommand("Say Hi!"));
invoker.doSomethingImportant();`,
    explanation: '`Command` 将请求封装成对象。`Invoker` 触发命令，`Receiver` (这里简化了) 执行具体逻辑。解耦了请求发送者和接收者。'
  },
  {
    id: 'iterator',
    name: '迭代器模式',
    englishName: 'Iterator',
    type: 'behavioral',
    description: '提供一种方法顺序访问一个聚合对象中各个元素，而又不需暴露该对象的内部表示。',
    analogy: '电视遥控器的“下一个频道”按钮。不管电视里存的是数字信号还是模拟信号，也不管频道列表是数组还是链表，你按“下一个”，它就给你切到下一个。你不需要知道电视内部是怎么存频道的。',
    scenario: '访问一个聚合对象的内容而无须暴露它的内部表示。例如：遍历数组、集合、树、图等，提供统一的 `next()` 接口。JS 中的 `for...of` 就是基于迭代器。',
    code: `interface Iterator<T> {
  current(): T;
  next(): T;
  key(): number;
  valid(): boolean;
  rewind(): void;
}

class WordsCollection {
  private items: string[] = [];

  getItems(): string[] { return this.items; }
  addItem(item: string): void { this.items.push(item); }

  getIterator(): Iterator<string> {
    return new AlphabeticalOrderIterator(this);
  }
}

class AlphabeticalOrderIterator implements Iterator<string> {
  private collection: WordsCollection;
  private position: number = 0;

  constructor(collection: WordsCollection) {
    this.collection = collection;
  }

  rewind() { this.position = 0; }
  current(): string { return this.collection.getItems()[this.position]; }
  key(): number { return this.position; }
  next(): string {
    const item = this.collection.getItems()[this.position];
    this.position += 1;
    return item;
  }
  valid(): boolean {
    return this.position < this.collection.getItems().length;
  }
}

const collection = new WordsCollection();
collection.addItem("First");
collection.addItem("Second");
collection.addItem("Third");

const iterator = collection.getIterator();
while (iterator.valid()) {
  console.log(iterator.next());
}`,
    explanation: '`Iterator` 接口定义了遍历所需的标准操作。具体迭代器实现遍历逻辑，集合类通过 `getIterator` 返回迭代器。'
  }
];
