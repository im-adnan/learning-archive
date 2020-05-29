#include<iostream>
using namespace std;
int main()
{
    int marks[10];
    int sum=0;
    float avg;
    for(int i=0;i<10;i++)
    {
        cout<<"Enter marks of student"<<i+1<<":";
        cin>>marks[i];
        sum = sum+marks[i];
    }
     avg = sum/10.0;
    cout<<"Average marks of 10 student in C++ ; "<<avg;
    return 0;
}

