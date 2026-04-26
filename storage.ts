import { 
  books, categories, cartItems, orders, orderItems, users,
  type Book, type InsertBook, 
  type Category, type InsertCategory,
  type CartItem, type InsertCartItem,
  type Order, type InsertOrder,
  type OrderItem, type InsertOrderItem,
  type User, type InsertUser
} from "@shared/schema";

export interface IStorage {
  // Books
  getAllBooks(): Promise<Book[]>;
  getBookById(id: number): Promise<Book | undefined>;
  getBooksByCategory(categoryId: number): Promise<Book[]>;
  getFeaturedBooks(): Promise<Book[]>;
  getNewArrivals(): Promise<Book[]>;
  getBestsellers(): Promise<Book[]>;
  searchBooks(query: string): Promise<Book[]>;
  
  // Categories
  getAllCategories(): Promise<Category[]>;
  getCategoryById(id: number): Promise<Category | undefined>;
  
  // Cart
  getCartItems(userId: string): Promise<(CartItem & { book: Book })[]>;
  addToCart(item: InsertCartItem): Promise<CartItem>;
  updateCartItemQuantity(id: number, quantity: number): Promise<CartItem | undefined>;
  removeFromCart(id: number): Promise<void>;
  clearCart(userId: string): Promise<void>;
  
  // Orders
  createOrder(order: InsertOrder, items: InsertOrderItem[]): Promise<Order>;
  getOrdersByUser(userId: string): Promise<Order[]>;
  getOrderItems(orderId: number): Promise<(OrderItem & { book: Book })[]>;
  
  // Users
  createUser(user: InsertUser): Promise<User>;
  getUserById(userId: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
}

export class MemStorage implements IStorage {
  private books: Map<number, Book>;
  private categories: Map<number, Category>;
  private cartItems: Map<number, CartItem>;
  private orders: Map<number, Order>;
  private orderItems: Map<number, OrderItem>;
  private users: Map<number, User>;
  
  private bookIdCounter: number;
  private categoryIdCounter: number;
  private cartItemIdCounter: number;
  private orderIdCounter: number;
  private orderItemIdCounter: number;
  private userIdCounter: number;
  
  constructor() {
    this.books = new Map();
    this.categories = new Map();
    this.cartItems = new Map();
    this.orders = new Map();
    this.orderItems = new Map();
    this.users = new Map();
    
    this.bookIdCounter = 1;
    this.categoryIdCounter = 1;
    this.cartItemIdCounter = 1;
    this.orderIdCounter = 1;
    this.orderItemIdCounter = 1;
    this.userIdCounter = 1;
    
    this.initializeData();
  }
  
  private initializeData() {
    // Initialize categories
    const categoryData: InsertCategory[] = [
      { nameEn: "Fiction", nameAr: "خيال", icon: "fa-book", bookCount: 812 },
      { nameEn: "Science", nameAr: "علوم", icon: "fa-flask", bookCount: 327 },
      { nameEn: "History", nameAr: "تاريخ", icon: "fa-landmark", bookCount: 531 },
      { nameEn: "Psychology", nameAr: "علم النفس", icon: "fa-brain", bookCount: 245 },
      { nameEn: "Cooking", nameAr: "طبخ", icon: "fa-utensils", bookCount: 189 },
      { nameEn: "Biography", nameAr: "سيرة ذاتية", icon: "fa-user", bookCount: 145 },
    ];
    
    categoryData.forEach(category => {
      this.categories.set(this.categoryIdCounter, {
        ...category,
        id: this.categoryIdCounter++
      });
    });
    
    // Initialize books
    const bookData: InsertBook[] = [
      {
        titleEn: "The Silent Patient",
        titleAr: "المريض الصامت",
        authorEn: "Alex Michaelides",
        authorAr: "أليكس ميكاليدس",
        descriptionEn: "A psychological thriller about a woman's act of violence against her husband and her subsequent silence.",
        descriptionAr: "إثارة نفسية عن عمل عنيف للمرأة ضد زوجها وصمتها اللاحق.",
        price: "19.99",
        coverImage: "https://images.unsplash.com/photo-1544947950-fa07a98d237f",
        categoryId: 1,
        rating: "4.5",
        isBestseller: 1,
        isNew: 1,
        isPopular: 0,
        isFeatured: 1,
        stock: 50,
        publishDate: new Date("2019-02-05")
      },
      {
        titleEn: "Circe",
        titleAr: "سيرس",
        authorEn: "Madeline Miller",
        authorAr: "مادلين ميلر",
        descriptionEn: "A bold and subversive retelling of the goddess's story that manages to be both epic and intimate.",
        descriptionAr: "إعادة سرد جريئة وثورية لقصة الإلهة التي تنجح في أن تكون ملحمية وحميمة.",
        price: "17.95",
        coverImage: "https://images.unsplash.com/photo-1541963463532-d68292c34b19",
        categoryId: 1,
        rating: "5.0",
        isBestseller: 1,
        isNew: 0,
        isPopular: 1,
        isFeatured: 1,
        stock: 30,
        publishDate: new Date("2018-04-10")
      },
      {
        titleEn: "Educated",
        titleAr: "متعلم",
        authorEn: "Tara Westover",
        authorAr: "تارا ويستوفر",
        descriptionEn: "A memoir about a young girl who, kept out of school, leaves her survivalist family and goes on to earn a PhD.",
        descriptionAr: "مذكرات عن فتاة صغيرة، أبقيت خارج المدرسة، تترك عائلتها المنجية وتذهب للحصول على الدكتوراه.",
        price: "16.20",
        coverImage: "https://images.unsplash.com/photo-1476275466078-4007374efbbe",
        categoryId: 6,
        rating: "4.0",
        isBestseller: 0,
        isNew: 0,
        isPopular: 1,
        isFeatured: 1,
        stock: 45,
        publishDate: new Date("2018-02-20")
      },
      {
        titleEn: "Where the Crawdads Sing",
        titleAr: "حيث تغني الكراودادز",
        authorEn: "Delia Owens",
        authorAr: "ديليا أوينز",
        descriptionEn: "A novel about an abandoned girl who raised herself in the marshes of North Carolina.",
        descriptionAr: "رواية عن فتاة مهجورة ربت نفسها في مستنقعات نورث كارولينا.",
        price: "22.99",
        coverImage: "https://images.unsplash.com/photo-1512820790803-83ca734da794",
        categoryId: 1,
        rating: "4.7",
        isBestseller: 1,
        isNew: 0,
        isPopular: 0,
        isFeatured: 1,
        stock: 25,
        publishDate: new Date("2018-08-14")
      },
      {
        titleEn: "The Midnight Library",
        titleAr: "مكتبة منتصف الليل",
        authorEn: "Matt Haig",
        authorAr: "مات هيج",
        descriptionEn: "Between life and death there is a library, and within that library, the shelves go on forever.",
        descriptionAr: "بين الحياة والموت هناك مكتبة، وداخل تلك المكتبة، تستمر الرفوف إلى الأبد.",
        price: "18.99",
        coverImage: "https://images.unsplash.com/photo-1589998059171-988d887df646",
        categoryId: 1,
        rating: "4.2",
        isBestseller: 0,
        isNew: 1,
        isPopular: 0,
        isFeatured: 0,
        stock: 40,
        publishDate: new Date("2020-08-13")
      },
      {
        titleEn: "Project Hail Mary",
        titleAr: "مشروع هيل ماري",
        authorEn: "Andy Weir",
        authorAr: "آندي وير",
        descriptionEn: "A lone astronaut must save the earth from disaster in an adventure story of survival, discovery, and redemption.",
        descriptionAr: "يجب على رائد فضاء وحيد أن ينقذ الأرض من الكارثة في قصة مغامرة عن البقاء والاكتشاف والفداء.",
        price: "24.99",
        coverImage: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e",
        categoryId: 2,
        rating: "4.8",
        isBestseller: 1,
        isNew: 1,
        isPopular: 0,
        isFeatured: 0,
        stock: 35,
        publishDate: new Date("2021-05-04")
      },
      {
        titleEn: "The Invisible Life of Addie LaRue",
        titleAr: "الحياة الخفية لآدي لارو",
        authorEn: "V.E. Schwab",
        authorAr: "ف.إي. شواب",
        descriptionEn: "A life no one will remember. A story you will never forget.",
        descriptionAr: "حياة لن يتذكرها أحد. قصة لن تنساها أبدا.",
        price: "21.95",
        coverImage: "https://images.unsplash.com/photo-1629992101753-56d196c8aabb?q=80&w=690&auto=format&fit=crop",
        categoryId: 1,
        rating: "4.9",
        isBestseller: 0,
        isNew: 1,
        isPopular: 1,
        isFeatured: 0,
        stock: 20,
        publishDate: new Date("2020-10-06")
      },
      {
        titleEn: "Klara and the Sun",
        titleAr: "كلارا والشمس",
        authorEn: "Kazuo Ishiguro",
        authorAr: "كازو إيشيجورو",
        descriptionEn: "The story of an Artificial Friend who observes the human condition from her place in a store.",
        descriptionAr: "قصة صديق اصطناعي يراقب الحالة الإنسانية من مكانه في متجر.",
        price: "20.99",
        coverImage: "https://images.unsplash.com/photo-1516979187457-637abb4f9353",
        categoryId: 1,
        rating: "4.3",
        isBestseller: 0,
        isNew: 1,
        isPopular: 0,
        isFeatured: 0,
        stock: 30,
        publishDate: new Date("2021-03-02")
      }
    ];
    
    bookData.forEach(book => {
      this.books.set(this.bookIdCounter, {
        ...book,
        id: this.bookIdCounter++
      });
    });
  }
  
  // Book methods
  async getAllBooks(): Promise<Book[]> {
    return Array.from(this.books.values());
  }
  
  async getBookById(id: number): Promise<Book | undefined> {
    return this.books.get(id);
  }
  
  async getBooksByCategory(categoryId: number): Promise<Book[]> {
    return Array.from(this.books.values()).filter(book => book.categoryId === categoryId);
  }
  
  async getFeaturedBooks(): Promise<Book[]> {
    return Array.from(this.books.values()).filter(book => book.isFeatured === 1);
  }
  
  async getNewArrivals(): Promise<Book[]> {
    return Array.from(this.books.values())
      .filter(book => book.isNew === 1)
      .sort((a, b) => b.publishDate.getTime() - a.publishDate.getTime());
  }
  
  async getBestsellers(): Promise<Book[]> {
    return Array.from(this.books.values()).filter(book => book.isBestseller === 1);
  }
  
  async searchBooks(query: string): Promise<Book[]> {
    const lowerQuery = query.toLowerCase();
    return Array.from(this.books.values()).filter(book => 
      book.titleEn.toLowerCase().includes(lowerQuery) || 
      book.titleAr.includes(lowerQuery) ||
      book.authorEn.toLowerCase().includes(lowerQuery) || 
      book.authorAr.includes(lowerQuery)
    );
  }
  
  // Category methods
  async getAllCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }
  
  async getCategoryById(id: number): Promise<Category | undefined> {
    return this.categories.get(id);
  }
  
  // Cart methods
  async getCartItems(userId: string): Promise<(CartItem & { book: Book })[]> {
    const items = Array.from(this.cartItems.values())
      .filter(item => item.userId === userId);
    
    return items.map(item => {
      const book = this.books.get(item.bookId);
      if (!book) throw new Error(`Book with id ${item.bookId} not found`);
      return { ...item, book };
    });
  }
  
  async addToCart(item: InsertCartItem): Promise<CartItem> {
    // Check if item already exists in cart
    const existingItem = Array.from(this.cartItems.values()).find(
      cartItem => cartItem.userId === item.userId && cartItem.bookId === item.bookId
    );
    
    if (existingItem) {
      // Update quantity if item exists
      return this.updateCartItemQuantity(existingItem.id, existingItem.quantity + item.quantity) as Promise<CartItem>;
    }
    
    // Add new item to cart
    const newItem: CartItem = {
      ...item,
      id: this.cartItemIdCounter++,
      dateAdded: new Date()
    };
    
    this.cartItems.set(newItem.id, newItem);
    return newItem;
  }
  
  async updateCartItemQuantity(id: number, quantity: number): Promise<CartItem | undefined> {
    const item = this.cartItems.get(id);
    if (!item) return undefined;
    
    const updatedItem = { ...item, quantity };
    this.cartItems.set(id, updatedItem);
    
    return updatedItem;
  }
  
  async removeFromCart(id: number): Promise<void> {
    this.cartItems.delete(id);
  }
  
  async clearCart(userId: string): Promise<void> {
    for (const [id, item] of this.cartItems.entries()) {
      if (item.userId === userId) {
        this.cartItems.delete(id);
      }
    }
  }
  
  // Order methods
  async createOrder(orderData: InsertOrder, items: InsertOrderItem[]): Promise<Order> {
    const orderId = this.orderIdCounter++;
    const order: Order = {
      ...orderData,
      id: orderId,
      orderDate: new Date()
    };
    
    this.orders.set(orderId, order);
    
    // Add order items
    items.forEach(item => {
      const orderItem: OrderItem = {
        ...item,
        id: this.orderItemIdCounter++,
        orderId
      };
      
      this.orderItems.set(orderItem.id, orderItem);
    });
    
    return order;
  }
  
  async getOrdersByUser(userId: string): Promise<Order[]> {
    return Array.from(this.orders.values())
      .filter(order => order.userId === userId)
      .sort((a, b) => b.orderDate.getTime() - a.orderDate.getTime());
  }
  
  async getOrderItems(orderId: number): Promise<(OrderItem & { book: Book })[]> {
    const items = Array.from(this.orderItems.values())
      .filter(item => item.orderId === orderId);
    
    return items.map(item => {
      const book = this.books.get(item.bookId);
      if (!book) throw new Error(`Book with id ${item.bookId} not found`);
      return { ...item, book };
    });
  }
  
  // User methods
  async createUser(userData: InsertUser): Promise<User> {
    const user: User = {
      ...userData,
      id: this.userIdCounter++
    };
    
    this.users.set(user.id, user);
    return user;
  }
  
  async getUserById(userId: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.userId === userId);
  }
  
  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }
}

export const storage = new MemStorage();
