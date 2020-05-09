#include<iostream>
using namespace std;

class Student
{
	protected:
	int grade,attandance;
	char name[10];

};

class Ug : public Student
{
	int sem,fee,sti;

	public:
	void getdata()
	{
		cout<<"Enter Grade: ";
		cin>>grade;
		cout<<"Name: ";
		cin>>name;
		cout<<"Attandance: ";
		cin>>attandance;
		cout<<"Enter Sem: ";
		cin>>sem;
		cout<<"Fee: ";
		cin>>fee;
		cout<<"Stipend: ";
		cin>>sti;
	}

	void display()
	{
		//cout<<name<<"\t"<<attandance<<"\t"<<sem<<"\n";
	}

	int getsem()
	{
		return(sem);
	}

	int getattandance()
	{
		return(attandance);
	}

};

class Pg : public Student
{
	int sem,fee,sti;

	public:
	void getdata()
	{
		cout<<"Enter Grade: ";
		cin>>grade;
		cout<<"Name: ";
		cin>>name;
		cout<<"Attandance: ";
		cin>>attandance;
		cout<<"Enter Sem: ";
		cin>>sem;
		cout<<"Fee: ";
		cin>>fee;
		cout<<"Stipend: ";
		cin>>sti;
	}
	void display()
	{
		//cout<<name<<"\t"<<attandance<<"\t"<<sem<<"\n";
	}

	int getsem()
	{
		return(sem);
	}

	int getattandance()
	{
		return(attandance);
	}

};

int main()
{

	Pg p[1];
	Ug u[1];

	int flag,attandance,sem,attandancesum=0,semcnt=0,j,i;

	cout<<"\nEnter Pg students details..\n";
	for(i=0; i<1; i++ )
		p[i].getdata();

	cout<<"\nEnter Ug students details..\n";
	for(i=0; i<1; i++ )
		u[i].getdata();

	cout<<"\nUG - students details..\n";
	cout<<"--------------------------\n";
	cout<<"Name\tattandance\tSem\n";
	for(i=0; i<1; i++ )
		u[i].display();
	cout<<"--------------------------\n";
	for(i=1; i<3; i++ )
	{
		flag=0;
		for(j=0; j<1; j++ )
		{
			sem=u[j].getsem();
			attandance=u[j].getattandance();

			if( i==sem )
			{
				attandancesum+=attandance;
				semcnt++;
				flag=1;
			}
		}
	if(flag)
	   cout<<i<<"\t"<<attandancesum/semcnt<<endl;
}

	attandancesum=0,semcnt=0;

	cout<<"\n\nPG - students details..\n";
	cout<<"--------------------------\n";
	cout<<"Name\tattandance\tSem\n";
	for(i=0; i<1; i++ )
		p[i].display();
	cout<<"--------------------------\n";
	for(i=1; i<9; i++ )
	{
		flag=0;
		for(j=0; j<1; j++ )
		{
			sem=p[j].getsem();
			attandance=p[j].getattandance();

			if( i==sem )
			{
				attandancesum+=attandance;
				semcnt++;
				flag=1;
			}
		}
			if(flag)
			cout<<i<<"\t"<<attandancesum/semcnt<<endl;
	}


	return 0;

}
