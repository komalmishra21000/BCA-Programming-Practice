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


     

}
