#include <stdio.h>
#include <string.h>

int main()
{
    int i,len=0,j;
    char str[20],str1[20],ch,ch1;
    printf("\nEnter the First String : " );
    gets(str);
    printf("\nEnter the Second String : " );
    gets(str1);
    for(i=0; str[i]!='\0'; ++i)
{
    len++;
}
len=len-1;
for(i=0; str1[i]!='\0'; ++i)
{
    str[len++]=str1[i];
    }
    str[len]='\0';
    printf("\n Concatenated String is: %s ",str);
    return 0;
}
