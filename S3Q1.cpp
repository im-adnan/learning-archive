#include <iostream>
#include<cstring>
using namespace std;

class rect1
{
public:
    double length, width, area;
    void calcArea();
};

class rect2
{
public:
    double length, width, area;
    void calcArea();
};

void displayMenu();
int main()
{
        char color1[10];
        char color2[10];

    int selection; // variable for menu selection

    rect1 firstrect1; // objects from rect1 class
    //rect1 secondrect1;

    rect2 firstrect2; // objects from rect2 class
    //rect2 secondrect2;

    do {
        displayMenu();
        cin >> selection;
        //cout << endl;
        cout<<"Enter Color For Rectangle1:";
        cin>>color1;
        cout<<"Entere Color For Rectangle2:";
        cin>>color2;

        char result = strcmp(color1, color2);


        if (selection == 1) // compare areas of a rect1 and a rect2
        {
            firstrect1.calcArea();
            firstrect2.calcArea();

            if (firstrect1.area== firstrect2.area)
                if(result==0)
            {
                cout << "The area of your rect1 is equal to that of your rect2." << endl;
            }
            else
            {
                cout << "The area of your rect1 is not equal to that of your rect2." << endl;
            }
        }

        else if (selection == 2) // exit program
        {
            return 0;
        }

        else
        {
            cout << "Please enter a valid selection.";
            cout << endl;
            continue;
        }
    } while (1);

    return 0;
}

void rect1::calcArea()// compute rect1 area
{
    cout << "Enter a length: ";
    cin >> length;
    cout << "Enter a width: ";
    cin >> width;

    area = (length * width);
}

void rect2::calcArea() // compute rect2 area
{
    cout << "Enter a length: ";
    cin >> length;
    cout << "Enter a width: ";
    cin >> width;

    area = (length * width);
}
void displayMenu() // menu options
{
    cout << endl;
    cout << "What would you like to do?" << endl;
    cout << "1. Compare the area of a rect1 and a rect2."<< endl;
    cout << "2. Exit."<<endl;
}
