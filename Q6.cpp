# include <iostream>
# include <cmath>
using namespace std;
class Interest
{
 private:
 float p,r,t,si,ci,total;
 public:
               void read ( )
          {
                 cout <<" Principle Amount : ";
                 cin>>p ;
                 cout<<" Rate of Interest : ";
                 cin>>r;
                 cout <<" Number of years : ";
                 cin>>t;
                 si= (p *r*t) /100;
                 total = p* (pow((1 + r / 100), t));
                 ci=total-p;
          }
              void show( )
         {
                cout<<"\n Principle Amount: "<<p;
                cout <<"\n Rate of Interest: "<<r;
                cout <<"\n Number of years: "<<t;
                cout <<"\n Simple Interest : "<<si;
                cout<<"\n Compound Interest:"<<ci;
         }
};
             int main ( )
          {
               Interest i ;
               i.read ( );
               i.show ( );
               return 0;
          }
