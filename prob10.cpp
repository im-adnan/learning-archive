#include <iostream>
using namespace std;
 
#define MAX 10
 
void insert();
void delete();
void display();
int queue_array[MAX];
int rear=-1;
int front=-1;
main()
{
    int choice;
    while (1)
    {
        cout<<"1.Insert element to queue \n";
        cout<<"2.Delete element from queue \n";
        cout<<"3.Display all elements of queue \n";
        cout<<"4.Quit \n";
        cout<<"Enter your choice : ";
        cin>>choice;
        switch (choice)
        {
            case 1:
            insert();
            break;
            case 2:
            delete();
            break;
            case 3:
            display();
            break;
            case 4:
            exit(1);
            default:
            cout<<"Wrong choice \n";
        } 
    } 
} 
 
void insert()
{
    int add_item;
    if (rear == MAX - 1)
    cout<<"Queue Overflow \n";
    else
    {
        if (front == - 1)
        front = 0;
        cout<<"Inset the element in queue : ";
        scanf("%d", &add_item);
        rear = rear + 1;
        queue_array[rear] = add_item;
    }
} 
void delete()
{
    if (front == - 1 || front > rear)
    {
        cout<<"Queue Underflow \n";
        return ;
    }
    else
    {
        cout<<"Element deleted from queue is : %d\n"<<queue_array[front];
        front = front + 1;
    }
} 
 
void display()
{
    int i;
    if (front == - 1)
        cout<<"Queue is empty \n";
    else
    {
        cout<<"Queue is : \n";
        for (i = front; i <= rear; i++)
            cout<<"%d "<<queue_array[i];
        cout<<"\n";
    }
} 
