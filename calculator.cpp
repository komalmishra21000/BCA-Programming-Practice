#include <iostream>
using namespace std ;

int main (){ 

    double num1 ;
    double num2 ;
    cout << " enter number :" ;
    cin >> num1 >> num2;

    cout << "addition is =" << num1 + num2 << "\n\n";
    cout << " sum is =" << num1 - num2 << "\n\n";
    cout << " multiplication is = " << num1 * num2 << "\n\n";


    if (num2 !=0) {
        cout << "division = " <<    num1 / num2 << "\n\n";
    }
    else {
    cout << " cannot be divided by zero " << "\n\n";}
return 0;
}
