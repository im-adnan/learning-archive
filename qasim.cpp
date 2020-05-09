#include<iostream>
using namespace std;

class Cat
{
public:
	int GetAge();
	void SetAge(int age);
	void Meow();
private:
	int itsAge;
};

// GetAge public accessor function
// returns private value of itsAge
int Cat::GetAge()
{
	return itsAge;
}

// SetAge public accessor function
// sets private value of itsAge
void Cat::SetAge(int age)
{
	itsAge = age;
}

// Simply prints "meow" to screen
void Cat::Meow()
{
	cout << "Meow." << endl;
}
