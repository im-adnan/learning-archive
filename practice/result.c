#include<stdio.h>

int main()
{
    int english, math, science;
    int percentage, total;
        printf("\nWhat are you marks in English?\n");
        scanf("%d", &english);
        printf("\nWhat are you marks in Math?\n");
        scanf("%d", &math);
        printf("\nWhat are you marks in Science?\n");
        scanf("%d", &science);
    total= (english + math + science);
    percentage= total/3;

        printf("\nTotal Marks: %d\n",total);
    if ((percentage<40) || (english<33) || (math<33) || (science<33))
    {
        printf("\nYou are fail & your total percentage is: %d\n", percentage);
        }
    else
    {
        printf("\nYou are pass & your total percentage is: %d\n", percentage);
    }
    return 0;
    
}
