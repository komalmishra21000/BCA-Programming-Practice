# include <iostream>
#include <cmath>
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



 cout << max(10 , 20 ) << "\n\n";
 cout << min(10, 30) << "\n\n";
 cout << sqrt(64) << "\n\n";
 cout << round (2.4) << "\n\n";
 cout << log (8) << "\n\n";

 bool iscodingfun= true;
 bool isfishtasty= false;

 cout << boolalpha;    
 cout << iscodingfun << "\n\n";
 cout << isfishtasty << "\n\n";


 int g = 10;
 int h = 29;
 cout <<(g>h) <<"\n\n";

 int r = 345;
 int t = 456;
 cout << (r<t) << "\n\n";

 cout << (9<10) << "\n\n";

 int f = 10 ;
 cout << (f==10) << "\n\n";
 cout<<(f!=10) << "\n\n";
 cout << (f>=10) << "\n\n";
 cout << (f<=10) << "\n\n";
 cout << (f>10) << "\n\n";


 int myage=25;
 int votingage=18;
 cout << ( myage==votingage) << "\n\n";
 cout << (myage <=votingage ) <<"\n\n";
 cout << (myage >= votingage ) << "\n\n";
 cout << ( myage != votingage) << "\n\n";

 int agee = 18;
 int minage =20;
 cout <<(agee >= minage) << "\n\n";



 return 0;

}
