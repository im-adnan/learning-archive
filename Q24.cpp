#include<iostream>
using namespace std;
int main()
{
    float a,b,c;
    cout << "Enter first number" << endl;
    cin >> a;
    cout << "Enter second number" << endl;
    cin >> b;
    try{
     if(b == 0){
        throw "error";
     }
    }catch(...){
         cout << "You tried to Divide by zero";
    }
     c = a/b;
     cout << c;
}
