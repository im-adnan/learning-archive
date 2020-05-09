
/*C++ program to read and print students information using two classes and simple inheritance.*/

#include <iostream>
using namespace std;

//Base class
class std_basic_info
{
    private:
        char name[30];
        int  age;
        char gender;
    public:
        void getBasicInfo(void);
        void putBasicInfo(void);
};

//function definitions
void std_basic_info::getBasicInfo(void)
{
    cout << "Enter student's basic information:" << endl;
    cout << "Name?: ";    cin >> name;
    cout << "Age?: ";     cin >> age;
    cout << "Gender?: ";cin >> gender;
}

void std_basic_info::putBasicInfo(void)
{
    cout << "Name: " << name << ",Age: " << age << ",Gender: " << gender << endl;
}

//Derived class
class std_Attendance_info:public std_basic_info
{
    private:
        int     totalA;
        float   perc;

    public:
        void getAttendanceInfo(void);
        void putAttendanceInfo(void);
};

//function definitions
void std_Attendance_info::getAttendanceInfo(void)
{
    cout << "Enter student's Monthly Attendance information:" << endl;
    cout << "Total Presents?: ";     cin >> totalA;
    perc= (float)((totalA*100)/30);

}

void std_Attendance_info::putAttendanceInfo(void)
{
    cout << "Total Presents: " << totalA << ",Percentage: " << perc << endl;
}

int main()
{
    //create object of derived class
    std_Attendance_info std;

    //read student basic and Attendance information
    std.getBasicInfo();
    std.getAttendanceInfo();

    //print student basic and Attendance information
    std.putBasicInfo();
    std.putAttendanceInfo();

    return 0;
}
