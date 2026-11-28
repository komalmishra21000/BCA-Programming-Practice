# include <iostream>
using namespace std;

int main () { 

    // student information 
    
int student_id = 123456;
int student_age = 18;
char student_grade = 'B';
double student_gpa = 9.9;

cout <<"student id is " <<student_id<<"\n\n";
cout << "student age is " << student_age << "\n\n";
cout << "student grade is " << student_grade << "\n\n";
cout << "student gpa is " << student_gpa << "\n\n";

int x , y , z ;
x= y = z = 50;
cout << x + y+ z << "\n\n";

const int a = 10;
cout << "value of a is " << a << "\n\n";


// calulating the area of a rectangle
int length = 10 ; 
 int width = 5 ;
 int area = length * width ;

 cout << "length of rectangle is " << length << "\n\n";
 cout << " width of rectangle is " << width << "\n\n";
 cout << " area of rectangle is " << area << "\n\n";


 int radius = 5;
int area_of_circle = 3.14 * radius * radius;
cout << " area of circle is " << area_of_circle << "\n\n";


int age ;
cout <<"enter your age = ";
cin >> age;
cout << " your age is " << age << "\n\n";

int marks ;
cout << " enter your marks = ";
cin >> marks;
cout << " your marks are " << marks << "\n\n";


cout << " enter age = "; 
cin >> age;
cout << "your age is " << age << "\n\n";


int m, n;
int product;
cout << "Type a number: ";
cin >> m;
cout << "Type another number: ";
cin >> n;
product = m * n;
cout << "Product is: " << product;

    return 0;   
    }         