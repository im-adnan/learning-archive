#include<iostream>
#include<cstring>
using namespace std;
class bookr
{
               char author[50];
               char title[50];
               char pub[50];
               double price;
               int numcopies;
   public:
               bookr();
               int access_title(char a[]);
               void input();
               void getdata(int);

};
bookr::bookr()
{
                 //char author[50]={"abc"};
                  //char title[50]={"efg"};
                  //char pub[50]={"hij"};
                //  price=500};
                //  numcopies=50;
}
int bookr::access_title(char a[])
{
               if(strcmp(title,a))
                              return 0;
               else return 1;
}
void bookr::getdata(int num)
{
               if(numcopies>=num)
                              cout<<"\nCost of "<<num<<" books is Rs. "<<(price*num);
               else
                  cout<<"\nSorry! These many copies are unavailable!";
}
void bookr::input()
{
               cout<<"\nTitle: ";
               cin>>title;
               cout<<"\nAuthor:";
               cin>>author;
               cout<<"\nPublisher:";
               cin>>pub;
               cout<<"\nPrices:";
               cin>>price;
               cout<<"\ncopies available:";
               cin>>numcopies;
}

int main()
{
   bookr obj[1];
   int n,i,j;
   char ttle[50];

   cout<<"Enter details of book:";
   for(int i=0;i<1;++i)
               obj[i].input();

   cout<<endl;
   cout<<"\n Enter title of required book\n";
   cin>>ttle;

   for(i=0; i<1; i++)
   {
               if(obj[i].access_title(ttle))
               {
                                             cout<<"\nHow many copies? ";
                                             cin>>n;
                                             //obj[i].getdata(n);

                                             if(obj[i].access_title(ttle))
                                             cout<<"\nBook Available";
               }
               else
                                             cout<<"\nBook Unavailable";
   }
   return 0;
}
