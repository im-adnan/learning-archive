#include<iostream>
using namespace std;
int main()
{
int i,min,max,avg,sum=0,marks[5]={50,70,65,80,56};
min=max=marks[0];
for(i=0;i<5;i++)
{
if(min>marks[i])
min=marks[i];
if(max<marks[i])
max=marks[i];
sum=sum+marks[i];
}
avg=sum/5;
cout<<"MINIMUM MARKS IS: "<<min<<endl;
cout<<"MAXIMUM MARKS IS: "<<max<<endl;
cout<<"TOTAL SUM OF MARKS IS: "<<sum<<endl;\
cout<<"AVERAGE OF MARKS IS: "<<avg<<endl;
return 0;
}
