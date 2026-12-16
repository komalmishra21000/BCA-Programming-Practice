# include <iostream>
using namespace std;

int main (){
    

    if (10>20)
    cout << "10 is greater than 20" << "\n\n";
    else    
    cout << "10 is not greater than 20" << "\n\n";


    int a = 10;
    int b = 20;

    bool isgreater = (a>b) ? true : false;
    cout << "is a greater than b ? " << isgreater << "\n\n";    



    int time =20;
    if (time<18) {
        cout << " good morning "; }
        else if (time <22) {
            cout << ( "good evening " "\n\n");}

            else {
            cout << ("good night ") ;} 


            int time1 = 22;
            bool ismorning = time <18;
            bool isevening = time <22;

            if (ismorning){
                cout << "good morning ";
            }
            else if (isevening){
                cout << "good evening " "\n\n";
            }
            else {
                cout << "good night ";
            }


            int a1 = 10;
            int b1 = 20;
            int c1 = 30;

            if (a1<b1&& a1<c1){
                cout << "a is the smallest number " "\n\n";
            }
        int d1 = 40;
        int e1 = 50;
        int f1 = 60;
         if (d1<e1 || d1<f1){
            cout << "at least one condition is true " "\n\n";

        }


        int age=22;
        if (age>=18){
            cout << "i am an adult " "\n\n";
        }
        else {
            cout << "i am not an adult " "\n\n";
        }
    return 0;
}