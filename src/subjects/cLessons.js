 export const cLessons = [
  {
    id: 1,
    title: "Introduction to C",
    description: `
C is a powerful general-purpose programming language created by Dennis Ritchie in 1972.
It is widely used for system programming, operating systems, and embedded systems.
Advantages:
1. Fast execution
2. Portable across platforms
3. Rich library support
4. Foundation for other languages
5. Closer to hardware for system-level programming`,
    code: `#include <stdio.h>
int main() {
    printf("Hello, C!\\n");
    return 0;
}`,
  },
  {
    id: 2,
    title: "Variables and Data Types",
    description: `
Variables store data; data types define what kind of data can be stored.
Types: int, float, double, char.
Advantages:
1. Efficient memory usage
2. Helps in type safety
3. Organizes data`,
    code: `#include <stdio.h>
int main() {
    int age = 21;
    float pi = 3.14;
    char grade = 'A';
    printf("Age: %d, Pi: %.2f, Grade: %c", age, pi, grade);
    return 0;
}`,
  },
  {
    id: 3,
    title: "Constants and Keywords",
    description: `
Constants are fixed values that cannot change during execution.
Keywords are reserved words like int, return, void.
Advantages:
1. Prevents accidental modifications
2. Improves program readability`,
    code: `#include <stdio.h>
#define PI 3.1416
int main() {
    const int days = 7;
    printf("Pi = %.4f, Days = %d", PI, days);
    return 0;
}`,
  },
  {
    id: 4,
    title: "Operators",
    description: `
Operators perform operations.
Types:
1. Arithmetic (+, -, *, /, %)
2. Relational (==, !=, >, <)
3. Logical (&&, ||, !)
4. Assignment (=, +=)
5. Increment/Decrement (++/--)`,
    code: `#include <stdio.h>
int main() {
    int a = 10, b = 3;
    printf("Sum = %d\\n", a + b);
    printf("Division = %d\\n", a / b);
    printf("Is a > b? %d", a > b);
    return 0;
}`,
  },
  {
    id: 5,
    title: "Control Statements",
    description: `
Control flow allows decision making.
- if: conditional execution
- else: alternate execution
- switch: multiple choices`,
    code: `#include <stdio.h>
int main() {
    int num = 2;
    if(num == 1) printf("One");
    else if(num == 2) printf("Two");
    else printf("Other");
    return 0;
}`,
  },
  {
    id: 6,
    title: "Loops",
    description: `
Loops repeat tasks.
- for: known iterations
- while: runs while condition true
- do-while: runs at least once`,
    code: `#include <stdio.h>
int main() {
    for(int i=1; i<=5; i++) {
        printf("%d ", i);
    }
    return 0;
}`,
  },
  {
    id: 7,
    title: "Functions",
    description: `
Functions are reusable blocks of code.
Advantages:
1. Modularity
2. Code reuse
3. Easier debugging`,
    code: `#include <stdio.h>
void greet() {
    printf("Hello, Function!\\n");
}
int main() {
    greet();
    return 0;
}`,
  },
  {
    id: 8,
    title: "Arrays",
    description: `
Arrays hold multiple values of same type.
Advantages:
1. Sequential storage
2. Easy access via index
3. Simplifies data management`,
    code: `#include <stdio.h>
int main() {
    int arr[3] = {10, 20, 30};
    for(int i=0; i<3; i++) {
        printf("%d ", arr[i]);
    }
    return 0;
}`,
  },
  {
    id: 9,
    title: "Strings",
    description: `
Strings are arrays of characters ending with '\\0'.
Advantages:
1. Easy text storage
2. Useful in input/output operations`,
    code: `#include <stdio.h>
int main() {
    char name[] = "C Language";
    printf("Welcome to %s!", name);
    return 0;
}`,
  },
  {
    id: 10,
    title: "Pointers",
    description: `
Pointers store memory addresses.
Advantages:
1. Dynamic memory allocation
2. Efficient array handling
3. Foundation of data structures`,
    code: `#include <stdio.h>
int main() {
    int num = 42;
    int *ptr = &num;
    printf("Value: %d, Address: %p", *ptr, ptr);
    return 0;
}`,
  },
  {
    id: 11,
    title: "Structures",
    description: `
Structures group different data types.
Advantages:
1. Organizes related data
2. Used in complex data models`,
    code: `#include <stdio.h>
struct Student {
    char name[20];
    int age;
};
int main() {
    struct Student s1 = {"John", 20};
    printf("Name: %s, Age: %d", s1.name, s1.age);
    return 0;
}`,
  },
  {
    id: 12,
    title: "Unions",
    description: `
Unions share memory among members.
Advantage: Saves memory when only one member is used at a time.`,
    code: `#include <stdio.h>
union Data {
    int i;
    float f;
};
int main() {
    union Data d;
    d.i = 10;
    printf("Integer: %d", d.i);
    return 0;
}`,
  },
  {
    id: 13,
    title: "Enums",
    description: `
Enums define named constants.
Advantages:
1. Improves readability
2. Simplifies coding`,
    code: `#include <stdio.h>
enum Week {Mon, Tue, Wed, Thu, Fri, Sat, Sun};
int main() {
    enum Week day = Wed;
    printf("Day: %d", day);
    return 0;
}`,
  },
  {
    id: 14,
    title: "Storage Classes",
    description: `
Storage classes define scope and lifetime of variables:
- auto
- static
- extern
- register`,
    code: `#include <stdio.h>
void demo() {
    static int count = 0;
    count++;
    printf("Count: %d\\n", count);
}
int main() {
    demo(); demo(); demo();
    return 0;
}`,
  },
  {
    id: 15,
    title: "Preprocessors",
    description: `
Preprocessors handle directives before compilation.
Examples: #define, #include, #ifdef`,
    code: `#include <stdio.h>
#define PI 3.1416
int main() {
    printf("Pi = %.2f", PI);
    return 0;
}`,
  },
  {
    id: 16,
    title: "Dynamic Memory Allocation",
    description: `
Memory allocation during runtime using malloc, calloc, free.
Advantages:
1. Efficient memory use
2. Flexible arrays`,
    code: `#include <stdio.h>
#include <stdlib.h>
int main() {
    int *arr = (int*) malloc(3 * sizeof(int));
    arr[0]=1; arr[1]=2; arr[2]=3;
    for(int i=0;i<3;i++) printf("%d ", arr[i]);
    free(arr);
    return 0;
}`,
  },
  {
    id: 17,
    title: "File Handling",
    description: `
Files allow permanent storage.
Functions: fopen, fprintf, fscanf, fclose.`,
    code: `#include <stdio.h>
int main() {
    FILE *fp = fopen("test.txt", "w");
    fprintf(fp, "Hello File!");
    fclose(fp);
    return 0;
}`,
  },
  {
    id: 18,
    title: "Recursion",
    description: `
Recursion is a function calling itself.
Advantages:
1. Elegant solutions for repetitive problems
2. Useful in algorithms (factorial, Fibonacci)`,
    code: `#include <stdio.h>
int fact(int n) {
    if(n==0) return 1;
    return n * fact(n-1);
}
int main() {
    printf("Factorial: %d", fact(5));
    return 0;
}`,
  },
  {
    id: 19,
    title: "Linked Lists",
    description: `
Linked lists are dynamic structures where each node stores data and address of next node.
Advantages:
1. Dynamic size
2. Efficient insert/delete`,
    code: `#include <stdio.h>
#include <stdlib.h>
struct Node {
    int data;
    struct Node* next;
};
int main() {
    struct Node* head = (struct Node*)malloc(sizeof(struct Node));
    head->data = 10;
    head->next = NULL;
    printf("Data: %d", head->data);
    return 0;
}`,
  },
  {
    id: 20,
    title: "Advanced Topics",
    description: `
Topics include:
1. Bitwise operators
2. Command line arguments
3. Memory management
4. Modular programming
5. Data structures (trees, graphs)`,
    code: `#include <stdio.h>
int main(int argc, char *argv[]) {
    printf("Program Name: %s", argv[0]);
    return 0;
}`,
  },
];

export default cLessons;
