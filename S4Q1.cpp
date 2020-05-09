#include <iostream>
using namespace std;
class company
{
    public:
    char name[50],b_group,add;
    int p_no,height,weight,d_no;
    struct{
        int  day;
        int  mon;
        int  year;
    };

};
int main()
{
    company c;
    cout << "Enter company information:" << endl;
    cout << "Enter name: ";
    cin >> c.name;
    cout<<"Enter blood group:";
    cin>>c.b_group;
    cout<<"Enter policy no:";
    cin>>c.p_no;
    cout << "Enter height: ";
    cin >> c.height;
    cout << "Enter weight:";
    cin >> c.weight;
    cout<<"Day:";
    cin>>c. day;
    cout<<"Month:";
    cin>>c. mon;
    cout<<"Year:";
    cin>>c. year;
    cout<<"Enter address:";
    cin>>c.
    add;
    cout<<"Enter DL_no:";
    cin>>c.d_no;
    cout << endl<<"Displaying company information:" << endl;
    cout << "Name: " << c.name << endl;
    cout << " Height:" << c.height << endl;
    cout << "Weight:" << c.weight << endl;
    cout<<"Date of Birth:"<<c. day<<":"<<c. mon<<":"<<c. year<<endl;
    cout<<"Address:"<<c.add<<endl;
    cout<<"DL_no:"<<c.d_no<<endl;
    cout<<"Enter policy no:"<<c.p_no<<endl;
    return 0;
}
