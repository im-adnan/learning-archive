#include<iostream>
using namespace std;

class Account
{
    string account holder;
    int accountNumber;
    int initialAmount;
    string typeOfAccount;
    string address;
    int currentBalance;

    public:
        Account(string name, int num, string type, string address, int current)
        {
            accountHolder = name;
            accountNumber = num;
            typeOfAccount = type;
            address = address;
            currentBalance = current;
        }
        void Deposit(int d)
        {
            if(typeOfAccount=="deposit")
                currentBalance+=d;
            cout<<"Error, your account don't supports this type of operation\n You need to create 'deposit' account\n";
        }
        int withDraw(int sum)
        {
            if(currentBalance>=sum)
        }
        currentBalance-=sum;return sum;
        }
        else
            cout<<"Your account don't have this ammount of money\n";
        }}
        int GetBalance()
        {
            return currentBalance;
        }
};
int main()
{
    Account
    acc("Anton","Sech");
    acc.Deposit(10);
    acc.withDraw(1000);
    cout<<"Your balance"<<acc.GetBalance()<<endl;
    return 0;
}
