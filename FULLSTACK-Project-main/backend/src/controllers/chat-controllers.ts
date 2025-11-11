import { Request, Response, NextFunction } from "express";
import User from "../models/user-model.js";
import { configureOpenAI } from "../configs/open-ai-config.js";
import { ChatCompletionRequestMessage, OpenAIApi } from "openai";

// ============================================================================
// COMPREHENSIVE PROBLEM SOLVER FOR MERN + C++ + JAVA + PYTHON + JAVASCRIPT
// ============================================================================

// Problem database with solutions
const problemDatabase: { [key: string]: string } = {
  // ==================== JAVASCRIPT PROBLEMS ====================
  "async": `JavaScript - Async/Await Example:
async function fetchData() {
  try {
    const response = await fetch('https://api.example.com/data');
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error('Error:', error);
  }
}
fetchData();`,

  "promise": `JavaScript - Promise Example:
function fetchData() {
  return new Promise((resolve, reject) => {
    fetch('https://api.example.com/data')
      .then(response => response.json())
      .then(data => resolve(data))
      .catch(error => reject(error));
  });
}
fetchData().then(data => console.log(data));`,

  "closure": `JavaScript - Closure Example:
function outer(x) {
  return function inner(y) {
    return x + y;
  };
}
const add5 = outer(5);
console.log(add5(3)); // Output: 8`,

  "array": `JavaScript - Array Methods Example:
const arr = [1, 2, 3, 4, 5];
const doubled = arr.map(x => x * 2);
const filtered = arr.filter(x => x > 2);
const summed = arr.reduce((sum, x) => sum + x, 0);
console.log(doubled, filtered, summed);`,

  "spread": `JavaScript - Spread Operator Example:
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2];
const obj = { a: 1, b: 2 };
const newObj = { ...obj, c: 3 };`,

  "destructure": `JavaScript - Destructuring Example:
const { name, age } = { name: 'John', age: 30 };
const [first, second] = [10, 20];
function greet({ name, age }) {
  console.log(\`Hello \${name}, you are \${age}\`);
}`,

  // ==================== JAVA PROBLEMS ====================
  "exception": `Java - Exception Handling Example:
try {
  int[] arr = new int[5];
  System.out.println(arr[10]); // ArrayIndexOutOfBoundsException
} catch (ArrayIndexOutOfBoundsException e) {
  System.out.println("Error: " + e.getMessage());
} finally {
  System.out.println("Cleanup code");
}`,

  "thread": `Java - Threading Example:
class MyThread extends Thread {
  public void run() {
    System.out.println("Thread is running");
  }
}
MyThread t = new MyThread();
t.start();`,

  "collection": `Java - Collections Example:
List<String> list = new ArrayList<>();
list.add("Apple");
list.add("Banana");
for (String item : list) {
  System.out.println(item);
}
Collections.sort(list);`,

  "javastream": `Java - Stream API Example:
List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5);
numbers.stream()
  .filter(n -> n > 2)
  .map(n -> n * 2)
  .forEach(System.out::println);`,

  "lambda": `Java - Lambda Expression Example:
List<String> list = Arrays.asList("a", "b", "c");
list.forEach(item -> System.out.println(item));
Comparator<Integer> comp = (a, b) -> a.compareTo(b);`,

  "javainterface": `Java - Interface Example:
interface Animal {
  void makeSound();
}
class Dog implements Animal {
  public void makeSound() {
    System.out.println("Woof!");
  }
}
Dog dog = new Dog();
dog.makeSound();`,

  // ==================== PYTHON PROBLEMS ====================
  "decorator": `Python - Decorator Example:
def my_decorator(func):
  def wrapper(*args, **kwargs):
    print("Before function call")
    return func(*args, **kwargs)
  return wrapper

@my_decorator
def say_hello():
  print("Hello!")

say_hello()`,

  "pyclass": `Python - Class Example:
class Person:
  def __init__(self, name, age):
    self.name = name
    self.age = age
  
  def greet(self):
    print(f"Hello, I am {self.name}")

person = Person("John", 30)
person.greet()`,

  "generator": `Python - Generator Example:
def fibonacci(n):
  a, b = 0, 1
  for _ in range(n):
    yield a
    a, b = b, a + b

for num in fibonacci(10):
  print(num)`,

  "comprehension": `Python - List Comprehension Example:
squares = [x**2 for x in range(10)]
evens = [x for x in range(10) if x % 2 == 0]
matrix = [[i + j for j in range(3)] for i in range(3)]
print(squares, evens, matrix)`,

  "with": `Python - Context Manager Example:
with open('file.txt', 'r') as file:
  content = file.read()
  print(content)
# File is automatically closed`,

  "module": `Python - Module Import Example:
import math
from collections import defaultdict
import numpy as np

print(math.sqrt(16))
d = defaultdict(list)
arr = np.array([1, 2, 3])`,

  // ==================== C++ PROBLEMS ====================
  "pointer": `C++ - Pointer Example:
int x = 10;
int* ptr = &x;
std::cout << "Value: " << *ptr << std::endl;
std::cout << "Address: " << ptr << std::endl;
ptr = nullptr;`,

  "vector": `C++ - Vector Example:
#include <vector>
std::vector<int> vec = {1, 2, 3, 4, 5};
vec.push_back(6);
for (int num : vec) {
  std::cout << num << " ";
}
vec.pop_back();`,

  "cpptemplate": `C++ - Template Example:
template <typename T>
T add(T a, T b) {
  return a + b;
}
std::cout << add(5, 10) << std::endl;
std::cout << add(3.5, 2.5) << std::endl;`,

  "cppclass": `C++ - Class Example:
class Rectangle {
  private:
    int width, height;
  public:
    Rectangle(int w, int h) : width(w), height(h) {}
    int area() { return width * height; }
};
Rectangle r(10, 20);
std::cout << r.area() << std::endl;`,

  "cppstring": `C++ - String Example:
#include <string>
std::string str = "Hello";
str += " World";
std::cout << str << std::endl;
std::cout << str.length() << std::endl;
std::cout << str.find("World") << std::endl;`,

  "fileio": `C++ - File I/O Example:
#include <fstream>
std::ofstream outfile("example.txt");
outfile << "Hello, World!";
outfile.close();

std::ifstream infile("example.txt");
std::string line;
std::getline(infile, line);
std::cout << line << std::endl;`,

  // ==================== MONGODB PROBLEMS ====================
  "mongodb": `MongoDB - CRUD Operations Example:
// Create
db.users.insertOne({ name: "John", age: 30 });

// Read
db.users.findOne({ name: "John" });

// Update
db.users.updateOne({ name: "John" }, { $set: { age: 31 } });

// Delete
db.users.deleteOne({ name: "John" });`,

  "mongoose": `MongoDB - Mongoose Schema Example:
const userSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true },
  age: Number,
  createdAt: { type: Date, default: Date.now }
});
const User = mongoose.model('User', userSchema);`,

  "aggregate": `MongoDB - Aggregation Pipeline:
db.users.aggregate([
  { $match: { age: { $gt: 25 } } },
  { $group: { _id: null, avgAge: { $avg: "$age" } } },
  { $sort: { avgAge: -1 } }
]);`,

  // ==================== EXPRESS PROBLEMS ====================
  "middleware": `Express - Middleware Example:
app.use((req, res, next) => {
  console.log("Middleware called");
  req.customData = "Some data";
  next();
});

app.get('/', (req, res) => {
  res.json({ message: "Hello" });
});`,

  "routes": `Express - Route Handlers Example:
app.get('/users/:id', (req, res) => {
  const id = req.params.id;
  res.json({ userId: id });
});

app.post('/users', (req, res) => {
  const { name, email } = req.body;
  res.status(201).json({ name, email });
});`,

  "errorhandling": `Express - Error Handling:
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: err.message,
    status: err.status || 500
  });
});

app.get('/', (req, res, next) => {
  const error = new Error("Not found");
  error.status = 404;
  next(error);
});`,

  "cors": `Express - CORS Middleware:
const cors = require('cors');
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));`,

  // ==================== REACT PROBLEMS ====================
  "usestate": `React - useState Hook Example:
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}`,

  "useeffect": `React - useEffect Hook Example:
import { useEffect, useState } from 'react';

function DataFetch() {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    fetch('/api/data')
      .then(res => res.json())
      .then(data => setData(data));
  }, []);
  
  return <div>{data && data.message}</div>;
}`,

  "usecontext": `React - useContext Hook Example:
const ThemeContext = createContext();

function App() {
  return (
    <ThemeContext.Provider value="dark">
      <Component />
    </ThemeContext.Provider>
  );
}

function Component() {
  const theme = useContext(ThemeContext);
  return <div>Theme: {theme}</div>;
}`,

  "usereducer": `React - useReducer Hook Example:
const [state, dispatch] = useReducer(
  (state, action) => {
    switch(action.type) {
      case 'INCREMENT': return state + 1;
      case 'DECREMENT': return state - 1;
      default: return state;
    }
  }, 0
);`,

  "form": `React - Form Handling Example:
function LoginForm() {
  const [formData, setFormData] = useState({ 
    email: '', 
    password: '' 
  });
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  
  return (
    <form onSubmit={(e) => handleChange(e)}>
      <input name="email" onChange={handleChange} />
      <input name="password" onChange={handleChange} type="password" />
    </form>
  );
}`,

  // ==================== NODE.JS PROBLEMS ====================
  "fs": `Node.js - File System Example:
const fs = require('fs');

fs.readFile('file.txt', 'utf8', (err, data) => {
  if (err) throw err;
  console.log(data);
});

fs.writeFileSync('output.txt', 'Hello World');`,

  "path": `Node.js - Path Module Example:
const path = require('path');

const dir = path.dirname('/user/home/file.txt');
const name = path.basename('/user/home/file.txt');
const ext = path.extname('/user/home/file.txt');
const resolved = path.resolve(__dirname, 'file.txt');`,

  "events": `Node.js - Events Example:
const EventEmitter = require('events');
const emitter = new EventEmitter();

emitter.on('message', (data) => {
  console.log('Message:', data);
});

emitter.emit('message', 'Hello World');`,

  "nodejs_stream": `Node.js - Streams Example:
const fs = require('fs');

const readable = fs.createReadStream('large-file.txt');
readable.on('data', (chunk) => {
  console.log('Chunk received');
});

readable.pipe(fs.createWriteStream('output.txt'));`,
};

// Function to find best matching solution
function findBestMatch(messageLower: string): string {
  const keywords = messageLower.split(/\s+/);
  
  for (const keyword of keywords) {
    if (problemDatabase[keyword]) {
      return problemDatabase[keyword];
    }
  }
  
  // Return generic help message if no match found
  return `I can help you with problems related to:

**MERN Stack:**
- MongoDB (mongodb, mongoose, aggregate)
- Express (middleware, routes, errorhandling, cors)
- React (usestate, useeffect, usecontext, usereducer, form)
- Node.js (fs, path, events, nodejs_stream)

**Programming Languages:**
- JavaScript: async, promise, closure, array, spread, destructure
- Java: exception, thread, collection, javastream, lambda, javainterface
- Python: decorator, pyclass, generator, comprehension, with, module
- C++: pointer, vector, cpptemplate, cppclass, cppstring, fileio

Ask me about any of these topics with keywords like:
"How to use async/await?" or "Java exception handling" or "MongoDB aggregation"

What would you like to learn?`;
}

export const generateChatCompletion = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { message } = req.body;

    // If authentication was removed (res.locals.jwtData missing), operate in public/guest mode.
    let user: any;
    if (res && (res as any).locals && (res as any).locals.jwtData && (res as any).locals.jwtData.id) {
      user = await User.findById((res as any).locals.jwtData.id);
      if (!user) {
        return res.status(401).json("User not registered / token malfunctioned");
      }
    } else {
      // guest user object - not persisted to DB (save is a no-op)
      user = {
        chats: [],
        save: async () => { /* no-op for guest */ },
        _id: "guest",
      };
    }

    // grab chats of users
    const chats = user.chats.map(({ role, content }: any) => ({
      role,
      content,
    })) as ChatCompletionRequestMessage[];
    chats.push({ content: message, role: "user" });

    // save chats inside real user object
    user.chats.push({ content: message, role: "user" });

    // Choose provider: GOOGLE, MOCK, or OPENAI (default)
    const provider = (process.env.GEN_PROVIDER || "MOCK").toUpperCase();

    if (provider === "GOOGLE") {
      // Use Google Generative Language REST API
      const apiKey = process.env.GOOGLE_API_KEY;
      if (!apiKey) {
        console.error("GEN_PROVIDER=GOOGLE but GOOGLE_API_KEY is not set");
        return res.status(500).json({ message: "Google API key not configured on server" });
      }

      const model = process.env.GOOGLE_GEMINI_MODEL || "text-bison-001";
      const promptText = chats
        .map((m) => `${m.role === "user" ? "User" : "Assistant"}: ${m.content}`)
        .join("\n") + "\nAssistant:";

      const url = `https://generativelanguage.googleapis.com/v1/models/${model}:generateText?key=${apiKey}`;
      try {
        const resp = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            prompt: { text: promptText },
            temperature: 0.2,
            maxOutputTokens: 512,
          }),
        });

        if (!resp.ok) {
          const txt = await resp.text().catch(() => "");
          console.error("Google API error", resp.status, txt);
          if (resp.status === 429)
            return res.status(429).json({ message: "Google API rate limit. Try again later." });
          if (resp.status >= 500)
            return res.status(503).json({ message: "Google service unavailable. Try again later." });
          return res.status(502).json({ message: "Google API returned an error", details: txt });
        }

        const body = await resp.json();
        let aiText: string =
          body?.candidates?.[0]?.output?.[0]?.content ||
          body?.candidates?.[0]?.content ||
          body?.candidates?.[0]?.text ||
          "";

        const assistantMessage = { role: "assistant", content: aiText || "(no response)" };
        user.chats.push(assistantMessage);
        await user.save();
        return res.status(200).json({ chats: user.chats });
      } catch (err: any) {
        console.error("Google Generative API error:", err);
        return res
          .status(502)
          .json({ message: "Failed to call Google Generative API", cause: err?.message || err });
      }
    } else if (provider === "MOCK") {
      // Comprehensive mock provider with training data for all topics
      console.log("Using MOCK provider with comprehensive problem database");
      const messageLower = message.toLowerCase();
      const responseText = findBestMatch(messageLower);

      const assistantMessage = { role: "assistant", content: responseText };
      user.chats.push(assistantMessage);
      await user.save();
      return res.status(200).json({ chats: user.chats });
    } else {
      // Default: OpenAI
      const config = configureOpenAI();
      const openai = new OpenAIApi(config);

      let chatResponse: any;
      try {
        chatResponse = await openai.createChatCompletion({
          model: "gpt-3.5-turbo",
          messages: chats,
        });
      } catch (err: any) {
        console.error(
          "OpenAI request failed:",
          err?.response?.status,
          err?.response?.data || err?.message || err
        );

        if (err && err.response && err.response.status) {
          const status = err.response.status;
          const data = err.response.data;
          if (status === 429) {
            return res
              .status(429)
              .json({ message: "OpenAI rate limit: Too many requests. Try again later." });
          }
          if (status >= 500) {
            return res.status(503).json({
              message: "OpenAI service unavailable. Try again later.",
              details: data,
            });
          }
          return res.status(502).json({ message: "OpenAI returned an error.", details: data });
        }
        return res
          .status(500)
          .json({ message: "Failed to contact OpenAI API", cause: err?.message || err });
      }

      user.chats.push(chatResponse.data.choices[0].message);
      await user.save();
      return res.status(200).json({ chats: user.chats });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message });
  }
};

export const getAllChats = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // If auth is disabled, return empty chats for public requests
    if (!(res && (res as any).locals && (res as any).locals.jwtData && (res as any).locals.jwtData.id)) {
      return res.status(200).json({ message: "OK", chats: [] });
    }

    const user = await User.findById((res as any).locals.jwtData.id);

    if (!user)
      return res.status(401).json({
        message: "ERROR",
        cause: "User doesn't exist or token malfunctioned",
      });

    if (user._id.toString() !== (res as any).locals.jwtData.id) {
      return res
        .status(401)
        .json({ message: "ERROR", cause: "Permissions didn't match" });
    }

    return res.status(200).json({ message: "OK", chats: user.chats });
  } catch (err) {
    console.log(err);
    return res.status(200).json({ message: "ERROR", cause: err.message });
  }
};

export const deleteAllChats = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // If auth is disabled, return success with empty chats
    if (!(res && (res as any).locals && (res as any).locals.jwtData && (res as any).locals.jwtData.id)) {
      return res.status(200).json({ message: "OK", chats: [] });
    }

    const user = await User.findById((res as any).locals.jwtData.id);

    if (!user)
      return res.status(401).json({
        message: "ERROR",
        cause: "User doesn't exist or token malfunctioned",
      });

    if (user._id.toString() !== (res as any).locals.jwtData.id) {
      return res
        .status(401)
        .json({ message: "ERROR", cause: "Permissions didn't match" });
    }

    //@ts-ignore
    user.chats = [];
    await user.save();
    return res.status(200).json({ message: "OK", chats: user.chats });
  } catch (err) {
    console.log(err);
    return res.status(200).json({ message: "ERROR", cause: err.message });
  }
};
