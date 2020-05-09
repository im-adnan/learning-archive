#include<iostream>
#include<cstring>
using namespace std;
class account
{
    char accountholdername[20];
    int accountno;
    int currentbalance;
    char typeofaccount[30];
    char address [20];
    int initialamount;
public:
    account(char*name,int num,int ini)
    {
        strcpy(acc_holder_name,name);
        acc_no=num;
        initial_amount=ini;
    }
    ~account(void)
    {
        cout<<"Object is Destroyed"<<endl;
    }
    account(char*name, int num, char*type, char*add, int current_bal)
    {
        strcpy(acc_holder_name, name);
        acc_no=num;
        strcpy(acc_type, type);
        strcpy(address, add);
        current balance = current;
    }
    void deposit(int d)
    {
        if(acc_type=="deposit")
        {
            current balance = current balance+d;
        }
        else
            cout<<"error";
    }
    int withdraw(int sum)
    {
        if(current balance >= sum)
        {
            current balance=current balance-sum;
            return sum;
        }
        else
            cout<<endl<<" Your account have no money"<<endl;
    }
    int get balance()
    {
        return current balance();
    }
    main()
    {
        account acc("Naved", 1234, "Withdraw", "Delhi", 3000);
        acc.deposit(100);
        acc.withdraw(5000);
        cout<<"Your Balance"<<acc.getbalance();
        }
};
