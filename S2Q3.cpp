#include<iostream>
using namespace std;
class employee
{
	int   emp_id,emp_exp;
	char  emp_name, emp_des,emp_dep;

	public:

		void get_details();
		void show_emp_details();
};

void employee :: get_details()
{
	cout<<"\nEnter employee id:\n";
	cin>>emp_id;
	cout<<"\nEnter employee name:\n";
	cin>>emp_name;
	cout<<"\nEnter employee designation:\n";
	cin>>emp_des;
	cout<<"\nEnter employee department:\n";
	cin>>emp_dep;
	cout<<"\nEnter employee Ecxperience:\n";
	cin>>emp_exp;
}

void employee :: show_emp_details()
{
	cout<<"\nDetails of: "<<emp_name;
	cout<<"\nEmployee Id: "<<emp_id;
	cout<<"\nEmployee designation: "<<emp_des;
	cout<<"\nEmployee department: "<<emp_dep;
	cout<<"\nEmployee experience:  "<<emp_exp;
}

int main()
{
	employee emp[10];
	int i,num;

	cout<<"\nEnter number of employees:\n";
	cin>>num;

	for(i=0;i<num;i++)
		emp[i].get_details();

	for(i=0;i<num;i++)
		emp[i].show_emp_details();
	return 0;
}
