#include<iostream>
using namespace std;

class scores
{
    int indivisual_count;
    static int total_count;
    public:
        void get()
        {
        cout<<"\n\n Initial: ";
        cin>>indivisual_count;
        total_count+=indivisual_count;
        }
        void disp()
        {
        cout<<"\n Indivisual Score: "<<indivisual_count;
        }
        static void disptotal()
        {
        cout<<"\n Total Score: "<<total_count;
        }
};
int scores::total_count=0;
int main()
{
scores s1,s2,s3 ;
s1.get();
s1.disp();
scores::disptotal();
s2.get();
s2.disp();
scores::disptotal();
s3.get();
s3.disp();
scores::disptotal();
}

