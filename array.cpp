# include <iostream>
# include <vector>
using namespace std;

int main () {
    int marks [3] = {90,80,70};
    marks [1] = 95;

cout << marks [0] << "\n\n" ;
cout << marks [1] << "\n\n";
cout << marks [2] << "\n\n" ; 



int number [3] = { 70, 80, 90};
 for (int i =0; i < 3 ; i++){
    cout << number[i] << "\n\n";
 }


 int num [5] = { 10, 20 , 30 , 40 , 50 };
 int length = sizeof(num) / sizeof(num[0]);
 cout << length << "\n\n";


 int total[3];

 cout << "enter "  << "\n\n";

 string cars [5] = {"volvox" , "qwer" , "tyui" , "rfcv" , "fkds"};
 for (int i =0; i<5;i++) {
    cout <<i << " = " << cars[i] <<"\n\n";
 } 

 int mynumber [5] = {1, 2,3,4,5} ;
 for ( int num: mynumber) {
    cout << num << "\n\n" ;
 }

 string  mycars [7] = {"qwert" , "dndj" , "sdnnc" , "djdhfj ", "mddjdnc" , "dhdjwnd" , "njdcm" };
 for ( string cars:mycars ) {
    cout << cars << "\n\n";
 }

 vector<string> sum = {"asdfg", "skdfh", "kscjx", "kssjdjs"};

sum.push_back("tesla");

for (string item : sum) {
    cout << item << "\n\n";

}
return 0;
}