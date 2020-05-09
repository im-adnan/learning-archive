#include<iostream>
using namespace std;
int main()
{
    int rows=5,i,j;
    i=1;
    while(i<=rows)
    {
        j=1;
        while(j<=i)
        {
            cout<<"*";
            j++;
        }
        cout<<"\n";
        i++;
    }
    return 0;
}
