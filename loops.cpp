# include <iostream>
using namespace std;

int main () {

    int i = 0 ;
    while (i<5){
        cout << i << "\n\n";
        i++;
    }


    int countdown = 3;
    while (countdown>0){
        cout << countdown <<"\n\n";
        countdown--;
    }
    cout << "happy new year" << "\n\n";


    int j = 0 ;
    do {
        cout << j << "\n\n";
        j++;
    } while (j < 5);

    int k = 0;
    while (k<=20){ 
        cout << k << "\n\n";
        k +=2;
    }

    int  f = 0 ; 
     while (f<=100){
        cout << f << "\n\n";
f +=5;  
     }


     int dice = 1 ; 
     while (dice <6) {
        if (dice <6) {
                cout << "you rolled a dice " << dice << "\n\n";}
            else{
                cout << " you lost the game " << "\n\n";}
                dice+=1;
            }
        


            int number = 1 ; 
            while (number <=10) {
                cout << "number is " << number << "\n\n";
                number+=1;  
            }



            for ( int q = 0 ; q<100; q++){
                cout << q << "\n\n";    
                
            } 


            for ( int w = 0 ; w <100; w+=2) {
                cout << w << "\n\n";

            }

            int sum=  0 ;
             for ( int ie = 1 ; ie <=10 ; ie++  ){
                sum += ie ;
            }
            cout << "Sum is: " << sum << "\n\n";


            for ( int a=1 ; a <=2; ++a){
                cout << "outer loop:" << a << "\n\n";
                for ( int b = 1 ; b <=3 ; ++b ){
                    cout << "inner loop :" << b << "\n\n";

                }
            }


            for ( int p = 1 ; p <=3 ; ++p){
                for ( int o = 1 ; o <=3; ++o){
                    cout << p*o << " " " "; 
                
                } cout << "\n\n"; 
        
            }


            int g ;
            cout << "enter a number : ";
            cin >> g;
            if (g < 0) {
                cout << "g is a negative number" << "\n\n";
            }
            else if (g >0 ) {
                cout << " g is a positive number " << "\n\n";
            }
            else { 
                 cout << " g is zero " << "\n\n";
            }

            int h ; 
            cout << " enter a sum ";
            cin >> h ;
            if (h  % 2 == 0 ){
                cout << " h is even " << "\n\n";
            }
            else { 
                 cout << "h is odd " << "\n\n";
                    
            }
    return 0 ;
}