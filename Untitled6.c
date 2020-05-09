#include<stdio.h>
#include<conio.h>
void main()
{
char str[20], *pt;
int i = 0;
clrscr();
printf("Pointer Example Program : Find or Calculate Length of String \n");
printf("Enter Any string [below 20 chars] : ");
gets(str);
pt = str;
while (*pt != '\0')
{
    i++;
pt++;
}
printf("Length of String : %d", i);
getch();
}
