# include <iostream> 
# include <cmath>
 using namespace std;

 int main () {

    cout << "name : Komal Mishra " << "\n";
    cout << "course : BCA" << "\n";
    cout << " language : C++" << "\n";
    cout << " i love programming" << "\n";


    cout << "**************" << "\n";
cout << "welcome to C++" << "\n";
cout << "**************" << "\n";
cout << "my name is Komal" << "\n";
cout << "I am a BCA student " << "\n";
cout << "***************" << "\n";

cout  << "Hello Komal! " << "\n" << "Welcome to programming ." << "\n";
cout << "C++ is intresting." << "\n" << "Keep learning!" << "\n";

cout << "====================" << "\n" << "My C++ Journey" << "\n" << "===================="<< "\n";
cout << "Name : Komal" << "\n" << "course : BCA" << "\n";
cout << "goal :become a programmer " << "\n" << "====================" << "\n";


string name = "komal";
int age = 18;
string course = "BCA";

cout << "name :" << name << "\n";
cout << "age :" << age << "\n";
cout << "course :" << course << "\n";


int marks = 75;
 cout << "Original Marks :"<< marks << "\n";
 int mark = 90 ; 
 marks = mark ; 
 cout << "updated marks :" << mark << "\n";


 int apple = 10; 
  int oranges = 5;
  int bananas = 7;
int totalfruit = apple + oranges + bananas ; 
cout << totalfruit  << "\n";

int a = 10 ; 
int b = 20;

int temp = a ; 
 a = b ;
 b = temp ;
 cout << a << "\n";
 cout <<b << "\n"; 


 int length = 12;
 int width = 8 ;
  int area = length * width ;
  cout << "area of Rectangle = " << area << "\n";

int Age = 18;
double height = 5.6;
char grade = 'A';
bool isStudent = true;
string Name = "Komal";

cout << " Age = " << age << "\n";
cout << "height = " << height << "\n";
cout << "grade = " << grade << "\n";
cout << "isStudent = " << isStudent << "\n";
cout << "Name = " << Name << " \n";

double Price= 499.99;
 int Quantity =  3;
char Code = 'P';
 int InStock=  1;
 cout << "Price= "<<Price << "\n";
 cout << "Quantity = "<<Quantity << "\n";
 cout << "Code = "<< Code<< "\n";
 cout << "InStock = "<<InStock << "\n";

 double number = 15.75;
 int result = number ;
 cout << number << "\n";
 cout << result << "\n";

 char letter = 'A';
 int asciiValue = letter ; 
 cout << letter << "\n";
 cout << asciiValue << "\n";


 double price = 250.75;
 int discount = 20;
 double finalprice = price - discount ;

 cout << price << "\n";
 cout << discount << "\n";
 cout << finalprice << "\n";

 int m = 20;
 int n = 6 ; 
  cout << "addition = " << m+n << "\n";
  cout << "substraction = "<< m-n << "\n";
  cout << "multiplication = " << m*n << "\n";
  cout << "division = " << m/n << "\n";
  cout << "modulus = " << m%n << "\n";


  int num = 10 ; 
  cout << num << "\n" ; 
    num++ ;
    cout << num << "\n";
   --num ;
    cout << num << "\n";

    int p= 15 ;
    int o=20;

    cout << (p==o) << "\n"; 
    cout <<( p != o )<< "\n";
    cout <<( p < o) << "\n";
    cout <<( p>o) << "\n";
    cout << (p<= o )<< "\n";
    cout <<( p>=o) << "\n"; 

    cout << ((p < o) && (p > 10)) << "\n";
    cout << ((p > o) || (p < 20) )<< "\n";
    cout << !(p == o) << "\n";


    int numb = 25;
    cout <<( numb += 10 ) << "\n";
    cout << (numb *=2) << "\n";
    cout << (numb -=20) << "\n";
    cout << ( numb /=5) << "\n";


    string firstname = "Komal";
    string lastname = "Mishra";
    string fullname = firstname +" " +  lastname;
    cout << fullname << "\n";

    string variablelanguage = "programming";
    cout  << variablelanguage.length() << "\n";

    string word = "Computer";
    cout << word[0] << "\n";
    cout << word[3] << "\n";
    cout << word[7] << "\n";


string Word = "Cat";
Word[0] = 'B';
cout << Word << "\n";


string city = "Rohtak";
cout << city[0] << "\n";
cout << city[5] << "\n";
cout << city.length() << "\n";
city[0] = 'M';
cout << city << "\n";


int q = 45;
int w = 78;
cout << max(q , w ) << "\n";
cout << min(q,w) << "\n";



  sqrt (144);
  round (7.6);
  cout << sqrt(144) << "\n";
  cout << round(7.6) << "\n";

 bool Student = true;
 bool hasJob = false;
cout << Student<< "\n";
cout << hasJob<< "\n";


int AGE = 18;
int minimumAge = 18;
bool canvote (AGE >= minimumAge) ;
cout << canvote << "\n";

bool hasid = true;
bool hasticket = false;
bool canenter =( hasid && hasticket);
cout << canenter << "\n";


bool hasEmail = false ;
bool hasPhone = true ;
bool canlogin = (hasEmail || hasPhone);
cout << canlogin << "\n";


bool studentmarks = true;
bool attendence = true ; 
bool ispassed = (studentmarks && attendence);
cout << ispassed << "\n";

int markS = 64;
bool pass = (markS >= 45);
int Attendence = 80;
bool present =(Attendence >=75);
bool studentpassed = (pass && present);
cout << studentpassed << "\n";


int temprature = 35;
if (temprature >30)
cout << "its hot "<< "\n";
else 
 cout << "weather is normal" << "\n";


 int value =17 ;
 if ( value % 2 == 0)
 cout << "even number" << "\n";
 else 
 cout << "odd number" << "\n";


 int day = 5;
  
 switch (day) { 
  case 1 :
  cout << "monday\n";
  break ;

  case 2 :
  cout << "tuesday\n";
  break;

  case 3 :
  cout << "wednesday\n";
  break ; 
  case 4 :
  cout << "thursday\n";
  break;
  case 5 : 
  cout << "friday\n";
  break;
  default :
  cout << "invalid day\n";
 }


 int vlu =1 ;
 switch (vlu) {
  case 1 :
  cout << "one\n";
  break;
  case 2: 
  cout << "two\n";
  break;
  case 3 :
  cout << "three\n";
break;
 }



 int vvv = 1;
 switch (vvv) {
  case 1 :
  cout << "one\n";
  case 2 : 
   cout << "two\n";
   case 3 : 
    cout << "three\n";
 }


 int mmm = 5 ;
 switch (mmm) {
  case 1 : 
  cout << "one\n";
  break ; 
  case 2 : 
   cout << "two\n";
   break ;
   default :
   cout << "invalid number\n";
 }


 int nnn = 6 ;
 switch (nnn) {
  case 1 :
  case 2 : 
  case 3 :
  case 4 :
  case 5 : 
  cout << "weekdays\n";
  break ; 
  case 6 : 
  case 7 : 
  cout << "weekends\n";
  break ; 
  default :
  cout << "invalid number\n";
 }


 char bbb = 'b';
 switch (bbb) {
  case 'a' : 
  cout << "exellent\n";
  break ; 
  case 'b':
  cout << "good\n";
  break;
  case 'c':
  cout << "average\n";
  break ; 
  case 'd':
  cout << "Needs Improvement\n";
  break ; 
  default : 
  cout << " character invalid\n";

 }


 int j = 4 ; 
  int k = 7 ; 
  char opration = '*';
  switch (opration) {
    case '+':
    cout << j+k << "\n";
    break ; 
    case '-':
    cout << j-k << "\n";
    break ; 
    case '*':
     cout << j*k <<"\n";
     break ; 
     case '/':
     cout << j/k << "\n";
     break ; 
     default :
     cout << "invalid oprations\n";
  }


  int lll = 2 ; 
  switch (lll) {
case 1 : 
cout << "tea\n";
break ; 
case 2 : 
cout << "coffee\n";
break ; 
case 3 : 
cout << "juice\n";
break ; 
default : 
cout << "invalid number\n";

  }
  

int month = 2 ;
switch (month) {
  case 1 :
  cout << "31\n";
  break ; 
  case 2 :
  cout << "28\n";
  break ;
  case 3 :
  cout << "31\n";
  break ;
  case 4 :
  cout << "30\n";
  break;
  default :
  cout << "invalid number\n";
}


int i = 3 ;
while (i<=5) {
  cout << i << "\n";
  i++ ;
}


int u = 5;
while (u >=1 ) {
  cout << u << "\n";
  u-- ;
}

int y=2;
while (y <=10) { 
  cout << y << "\n";
  y+=2;
}


int t = 1 ;
while ( 1 <= 10) { 
  if (t == 7 ) {break ;}
  cout << t << "\n";
  t++;
}


int tt = 1 ; 
while (tt <=10) { 
  tt++;
  if (tt==3) { 
    continue;
  }
  cout << tt << "\n";

}

int yy = 13 ;
do {
  cout << yy << "\n";
  yy++;
}while (yy<=5);

int uu = 0;
while (uu <50) {
uu+=5;
cout << uu << "\n";
}


for (int q = 1 ; q<=5 ;q++ ) {
  cout << q << "\n";
}

for (int qq=3 ; qq<=7 ; qq++) {
  cout << qq << "\n";
}

for (int w = 5 ; w>=1 ; w--) {
  cout << w << "\n";
}

for (int ww = 10 ; ww>=1 ; ww--) { 
  cout << ww << "\n";
}


for (int i = 2; i <= 10; i += 2) {
  cout << i << "\n";
}

for (int ee = 1 ; ee <=10 ; ee++) {
if (ee==6) { 
   continue;
}
cout << ee << "\n";
}

for (int rr = 1; rr<=6; rr++) { 
  for (int tt = 1 ; tt<=4; tt++) { 
    cout << rr << " " << tt << "\n";
  }
}


int sun = 0;
for (int aa = 1 ; aa<=10 ; aa++) {
  sun+=aa;}
  cout << sun << "\n";

  int nu[4] = { 65 , 75 , 85 , 95} ;
  cout << nu[0] << "\n";
  cout << nu[1] << "\n";
  cout << nu[2] << "\n";
  cout << nu[3] << "\n";


   int no[4] = {65 , 75 , 85 , 95};
  no[2]=100;
  cout << no[2] << "\n";



  int nm[5] = {55 , 65 , 75, 85 , 95 };
  for (int s = 0 ; s<5 ; s++){ 
   cout << nm[s] << "\n";
}


int nl[] = {12 , 23, 34, 45, 56, 67};
int lkj = sizeof(nl)/ sizeof(nl[0]);
cout << lkj << "\n";



int tyy[4] = {12 , 23, 34, 45};
sun= 0;
for (int v=0 ; v<4 ; v++){
  sun +=tyy[v];
}
cout << sun << "\n";


int hj[5] = {5 , 10 , 15 , 20 , 25} ;
cout << hj[0]  << "\n";
cout << hj[4] << "\n";


int jh[5] = {10, 20, 30, 40, 50};
jh[1] = 100;
jh[3]= 200;
for (int b = 0; b<5 ; b++) {
  cout << jh[b] << "\n";
}


int gf[5] = {2 , 4, 6, 8, 10};
sun = 0;
for ( int g=0; g<5 ; g++) {
  sun+=gf[g];
}
cout << sun << "\n";


int arr[3] = { 2 , 3 , 4 } ;
for (int z = 0 ; z < 3 ; z++) {

  cout << arr[z] << "\n"; 

}


int ar[5] = {12, 13, 36, 48, 60};
for ( int v=0; v<5 ; v++) { 
cout << ar[v] << "\n";
}


int array[5];
cout << " enter five numbers = " ;
for (int x = 0 ; x < 5 ; x++) {
cin>>array[x];
}
cout << "your array is = ";
for (int x = 0 ; x<5 ; x++ ) {
  if (array[x] % 2 !=0)
  cout << array[x] << " " << "\n";

}


int dd[5] = {12 , 67 , 34 , 345 , 34};
sun = 0 ;
for (int d=0 ; d<5 ; d++) {
  sun = sun+dd[d];
}
cout << sun << " ";


int arra[5] = {10, 20, 30, 40, 50};
sun=0;
for ( int o = 0; o<5 ;o++) {
sun = sun+arra[o];
} 
float avg = (float)sun / 5 ;
cout << avg << " ";



int wer[5] = { 12,23,34,45,56 } ;
int smallest = wer[0];
int target = 45;

for (int er = 0 ; er<5 ;er++) {
  if (wer[er] < smallest )
  {
    smallest  =wer[er];
wer[er] == target;
  } 
}                                 
  cout << smallest << " ";
  cout << target << "\n";
  


  

return 0 ;

 }

