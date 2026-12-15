# include <iostream>
using namespace std;

int main () {

    int x = 10;
    int  y = 20;

    cout << (x+y) << "\n\n";
    cout << (x-y) << "\n\n";
    cout << (x*y) << "\n\n";
    cout << (x/y) << "\n\n";
    cout << (x%y) << "\n\n";
    cout << (x==y) << "\n\n";

    int z =10;
    cout << --z << "\n\n";
    cout << ++z << "\n\n";



    // example  (real life) of operator precedence
    int PeopleInRoom = 10;

    PeopleInRoom++ ;
    PeopleInRoom++ ;
    PeopleInRoom++ ;
    

     cout << "People in room are " << PeopleInRoom << "\n\n";
     
     PeopleInRoom-- ;

     cout << "People in room are " << PeopleInRoom << "\n\n";

 # include <string>
 string name = "komal";
 string surname = "mishra"     ;
 string fullname = name + " " + surname;
 cout << "full name is " << fullname << " \n\n";


 string l= "21"; 
 string k= "21";
 string j= l+k;
 cout << " sum of l and k is " << j<< "\n\n";

 string text = "abcdefghijklmnopqrstuvwxyz";
 cout << "length of text is " << text.length() << "\n\n";


 string mystring = "hello world";
 cout << mystring[0] << "\n\n";
 cout << mystring[1] << "\n\n";
 cout << mystring[2] << "\n\n";
 cout << mystring[3] << "\n\n";
 cout << mystring[4] << "\n\n";
 cout << mystring[5] << "\n\n";
 cout << mystring[6] << "\n\n";
 cout << mystring[7] << "\n\n";
 cout << mystring[8] << "\n\n";
 cout << mystring[9] << "\n\n";
 cout << mystring[10] << "\n\n";



 mystring.at(0) = 'j';
 cout << mystring << "\n\n";
 return 0;

}
