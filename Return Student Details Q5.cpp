#include<iostream>
using namespace std;
class Student
{
		private: char name[20],add[20];
	  	int roll,zip;
		public: Student ( );	//Constructor
			~Student( );		//Destructor
			void read( );
			void disp( );
};
Student :: Student( )
{
	cout<<"This is Student Details"<<endl;
}
void Student :: read( )
{
	cout<<"Enter the student Name  ";
	cin>>name;
	cout<<"Enter the student roll no  ";
	cin>>roll;
	cout<<"Enter the student address  ";
	cin>>add;
	cout<<"Enter the Zipcode  ";
	cin>>zip;
}
void Student :: disp( )
{
	cout<<"Student Name :"<<name<<endl;
	cout<<"Roll no is :"<<roll<<endl;
	cout<<"Address is :"<<add<<endl;
	cout<<"Zipcode is :"<<zip;
}
Student :: ~Student( )
{
	cout<<"\nStudent Detail is Closed";
}
int main( )
{
	Student s;
	s.read ( );
	s.disp ( );
	return 0;
}
