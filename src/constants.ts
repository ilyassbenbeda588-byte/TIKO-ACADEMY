import { Course } from './types';

export const UI_STRINGS = {
  en: {
    appName: 'TIKO-ACADEMY',
    searchPlaceholder: 'Search courses...',
    streak: 'DAY STREAK',
    beginner: 'Beginner',
    intermediate: 'Intermediate',
    advanced: 'Advanced',
    previous: 'Previous',
    markComplete: 'Mark as Complete',
    completed: 'Completed',
    settings: 'Settings',
    theme: 'Theme',
    light: 'Light',
    dark: 'Dark',
    language: 'Language',
    english: 'English',
    arabic: 'Arabic',
    close: 'Close',
    python: 'python',
    runLocal: 'Try running this code in your local Python environment.',
    challenges: 'Challenges',
    points: 'Points',
    level: 'Level',
    solve: 'Solve Challenge',
    solved: 'Solved',
    difficulty: 'Difficulty',
    reward: 'Reward',
    rank: 'Rank',
    noChallenges: 'No challenges found.',
    backToLessons: 'Back to Lessons'
  },
  ar: {
    appName: 'تيكو أكاديمي',
    searchPlaceholder: 'ابحث عن الدورات...',
    streak: 'أيام متتالية',
    beginner: 'مبتدئ',
    intermediate: 'متوسط',
    advanced: 'متقدم',
    previous: 'السابق',
    markComplete: 'تحديد كمكتمل',
    completed: 'مكتمل',
    settings: 'الإعدادات',
    theme: 'المظهر',
    light: 'فاتح',
    dark: 'داكن',
    language: 'اللغة',
    english: 'الإنجليزية',
    arabic: 'العربية',
    close: 'إغلاق',
    python: 'بايثون',
    runLocal: 'جرب تشغيل هذا الكود في بيئة بايثون المحلية الخاصة بك.',
    challenges: 'التحديات',
    points: 'النقاط',
    level: 'المستوى',
    solve: 'حل التحدي',
    solved: 'تم الحل',
    difficulty: 'الصعوبة',
    reward: 'المكافأة',
    rank: 'الرتبة',
    noChallenges: 'لم يتم العثور على تحديات.',
    backToLessons: 'العودة إلى الدروس'
  }
};

export const LEVEL_CONFIG = [
  { level: 1, minPoints: 0, rank: 'Novice' },
  { level: 2, minPoints: 100, rank: 'Apprentice' },
  { level: 3, minPoints: 300, rank: 'Coder' },
  { level: 4, minPoints: 600, rank: 'Developer' },
  { level: 5, minPoints: 1000, rank: 'Master' },
  { level: 6, minPoints: 2000, rank: 'Grandmaster' },
];

export const CHALLENGES = [
  {
    id: 'sum-two',
    title: 'Sum of Two Numbers',
    description: 'Write a function `add(a, b)` that returns the sum of two numbers.',
    difficulty: 'Beginner',
    points: 20,
    testCase: 'add(5, 3)',
    solution: 'def add(a, b):\n    return a + b'
  },
  {
    id: 'reverse-string',
    title: 'Reverse a String',
    description: 'Write a function `reverse_str(s)` that returns the reversed version of the input string.',
    difficulty: 'Beginner',
    points: 30,
    testCase: 'reverse_str("hello")',
    solution: 'def reverse_str(s):\n    return s[::-1]'
  },
  {
    id: 'is-prime',
    title: 'Check Prime Number',
    description: 'Write a function `is_prime(n)` that returns `True` if a number is prime, and `False` otherwise.',
    difficulty: 'Intermediate',
    points: 50,
    testCase: 'is_prime(17)',
    solution: 'def is_prime(n):\n    if n < 2: return False\n    for i in range(2, int(n**0.5) + 1):\n        if n % i == 0: return False\n    return True'
  },
  {
    id: 'fibonacci',
    title: 'Fibonacci Sequence',
    description: 'Write a function `fib(n)` that returns the n-th Fibonacci number.',
    difficulty: 'Intermediate',
    points: 60,
    testCase: 'fib(10)',
    solution: 'def fib(n):\n    if n <= 1: return n\n    a, b = 0, 1\n    for _ in range(n):\n        a, b = b, a + b\n    return a'
  }
];

export const COURSES: Course[] = [
  {
    id: 'intro-python',
    title: 'Python Basics',
    level: 'Beginner',
    lessons: [
      {
        id: 'what-is-python',
        title: 'What is Python?',
        content: `Python is a high-level, interpreted programming language known for its readability and versatility. It was created by Guido van Rossum and first released in 1991.

### Key Features:
- **Easy to Read:** Python's syntax is designed to be clear and concise.
- **Interpreted:** Code is executed line by line, making debugging easier.
- **Large Standard Library:** Python comes with many built-in modules.
- **Dynamic Typing:** You don't need to declare variable types.`,
        codeSnippet: `print("Hello, TIKO-ACADEMY!")`
      },
      {
        id: 'variables-data-types',
        title: 'Variables & Data Types',
        content: `In Python, variables are used to store data. You don't need to specify the type of variable; Python infers it.

### Common Data Types:
- **int:** Integers (e.g., 5, -10)
- **float:** Floating point numbers (e.g., 3.14, -0.01)
- **str:** Strings (e.g., "Hello")
- **bool:** Booleans (True or False)`,
        codeSnippet: `name = "Tiko"
age = 25
height = 1.75
is_student = True

print(f"{name} is {age} years old.")`
      },
      {
        id: 'lists-basics',
        title: 'Working with Lists',
        content: `Lists are used to store multiple items in a single variable. They are ordered, changeable, and allow duplicate values.

### Basic Operations:
- **Accessing:** \`my_list[0]\`
- **Appending:** \`my_list.append("new item")\`
- **Removing:** \`my_list.remove("item")\``,
        codeSnippet: `fruits = ["apple", "banana", "cherry"]
fruits.append("orange")
print(fruits[1]) # Output: banana
print(len(fruits)) # Output: 4`
      }
    ]
  },
  {
    id: 'control-flow',
    title: 'Control Flow',
    level: 'Beginner',
    lessons: [
      {
        id: 'if-statements',
        title: 'If Statements',
        content: `Control the flow of your program using conditional statements.

### Syntax:
\`\`\`python
if condition:
    # code to execute if true
elif another_condition:
    # code to execute if second condition is true
else:
    # code to execute if none are true
\`\`\``,
        codeSnippet: `score = 85
if score >= 90:
    print("Grade: A")
elif score >= 80:
    print("Grade: B")
else:
    print("Grade: C")`
      },
      {
        id: 'loops',
        title: 'For & While Loops',
        content: `Loops allow you to execute a block of code repeatedly.

### For Loops:
Used for iterating over a sequence (like a list or a range).

### While Loops:
Executes as long as a condition is true.`,
        codeSnippet: `# For loop
for i in range(5):
    print(f"Iteration {i}")

# While loop
count = 0
while count < 3:
    print(f"Count is {count}")
    count += 1`
      }
    ]
  },
  {
    id: 'functions-modules',
    title: 'Functions & Modules',
    level: 'Intermediate',
    lessons: [
      {
        id: 'defining-functions',
        title: 'Defining Functions',
        content: `Functions are blocks of code that only run when called. You can pass data, known as parameters, into a function.

### Syntax:
\`\`\`python
def my_function(param1, param2):
    return param1 + param2
\`\`\``,
        codeSnippet: `def greet(name="User"):
    return f"Hello, {name}!"

print(greet("Tiko"))
print(greet())`
      }
    ]
  },
  {
    id: 'code-library',
    title: 'Code Library',
    level: 'Intermediate',
    lessons: [
      {
        id: 'file-handling',
        title: 'File Handling',
        content: `Reading and writing files is a fundamental task. Python makes it easy with the \`with\` statement, which ensures files are properly closed.`,
        codeSnippet: `# Writing to a file
with open("test.txt", "w") as f:
    f.write("Hello World")

# Reading from a file
with open("test.txt", "r") as f:
    content = f.read()
    print(content)`
      },
      {
        id: 'json-parsing',
        title: 'JSON Parsing',
        content: `JSON is a common data format. Python's \`json\` module allows you to parse JSON strings into dictionaries and vice versa.`,
        codeSnippet: `import json

# JSON string to Dictionary
json_data = '{"name": "Tiko", "age": 25}'
data = json.loads(json_data)
print(data["name"])

# Dictionary to JSON string
new_json = json.dumps(data)
print(new_json)`
      },
      {
        id: 'request-api',
        title: 'API Requests',
        content: `The \`requests\` library is the standard for making HTTP requests in Python. (Note: requires \`pip install requests\`)`,
        codeSnippet: `import requests

# Simple GET request
# response = requests.get("https://api.github.com")
# print(response.status_code)
# print(response.json())
print("API requests are easy with the requests library!")`
      }
    ]
  },
  {
    id: 'advanced-python',
    title: 'Advanced Features',
    level: 'Advanced',
    lessons: [
      {
        id: 'decorators',
        title: 'Decorators',
        content: `Decorators allow you to modify the behavior of a function or class. They are a powerful tool for wrapping code.

### Example:
A simple decorator that prints a message before and after a function call.`,
        codeSnippet: `def my_decorator(func):
    def wrapper():
        print("Something is happening before the function is called.")
        func()
        print("Something is happening after the function is called.")
    return wrapper

@my_decorator
def say_hello():
    print("Hello!")

say_hello()`
      }
    ]
  }
];
