#include <iostream>
using namespace std;

class A
{
 	public:
 	int x;
};
class B : public A
{
 	public:
 	B()
 	{
 	   cout<<"enter the value of x: "<<endl;
 	   cin>>x;
 	}
};
class C
 {
 	public:
 	int y;
 	C()
 	{
 	   cout<<"enter the value of y: "<<endl;
 	   cin>>y;
        }
};
class D : public B, public C
{
 	public:
 	void sum()
 	{
 	    cout << "Sum= " << x + y<<endl;
 	}
 	void sub()
 	{
	 cout << "subtraction= " << x - y<<endl;
	}
	void mul()
	{
		 cout << "multiplication= " << x * y<<endl;
	}
	void div()
	{
	    if(y<=0)
        {
            cout << "division= " << x / y<<endl;
        }
        else
        {
            cout << "does not exist"<<endl;
        }
 	}
};

int main()
{
         D obj1;
 	obj1.sum();
 	obj1.sub();
 	obj1.mul();
 	obj1.div();
 	return 0;
}
