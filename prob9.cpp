#include <iostream>
using namespace std;

class Account{
              string accountHolder;
              int accountNumber;
              int initialAmount;
              string typeOfAccount;
              string address;
              int currentBalance;
public:
              {
                accountHolder = name;
                accountNumber = num;
                initialAmount = init;
              }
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
               if (typeOfAccount == "deposit")
                  currentBalance+=d;
                 else
              cout<<"Error, your account don't supports this type of opperation\nYou need to create 'deposit' account\n";
              }
      int withDraw(int sum)
              {
               if (currentBalance >= sum)
                  {
                    currentBalance-=sum; return sum;
                  }
                  else
                  cout<<"Your account don't have this amount of money\n";
              }
     int GetBalance()
              {
                return currentBalance;
              }
    };

int main()
    {
       Account acc("Anton",123,"deposit","sechenova6",1000);
       acc.Deposit(10);
       acc.withDraw(1000);
       cout<<"Your balance "<<acc.GetBalance()<<endl;
       return 0;
    }

