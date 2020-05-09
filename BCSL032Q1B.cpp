#include<iostream>
using namespace std;
class account
{
    char name[50];
    int accountno;
    char type[30];
    int balance;

public:
    void input();
    void show();
    void deposit();
    void withdraw();
};
void account::input()
{
    cout<<"Enter the Name:";
    cin>>name;
    cout<<"Enter the account no:";
    cin>>accountno;
    cout<<"Enter the account type:";
    cin>>type;
    cout<<"Enter the account balance:";
    cin>>balance;
}

void account::withdraw()
{
    int a;
    cout<<"\nEnter amount to withdraw:";
    cin>>a;
    if(balance>=a)
        balance=balance-a;
    else
        cout<<"\nInsufficient balance"<<endl;
}
void account::deposit()
{
    int a;
    cout<<"Enter amount to deposit:";
    cin>>a;
    balance=balance+a;
}
void account::show()
{
    cout<<"\nName:"<<name<<endl;
    cout<<"Account no:"<<accountno<<endl;
    cout<<"Account type:"<<type<<endl;
    cout<<"Account balance:"<<balance<<endl;
}
class saving_account:public account
{
public:
    void show()
    {
        cout<<"\nSaving Account details===\n";
        account::show();
    }
};
int main()
{
    saving_account b;
    b.input();
    b.show();
    b.deposit();
    b.show();
    b.withdraw();
    b.show();
    return 0;
}
