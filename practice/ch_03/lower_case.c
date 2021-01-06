#include<stdio.h>
int main()
{       
    char al;
    printf("\nEnter a Character:\n");
    scanf("%c", & al);
    if(al > 96 && al < 123 )
    {
        printf("Your input character is in Lower case: %c\n");
    }
    else
    {
        printf("Your input character is in Upper case: %c\n");
    }
    return 0;
}