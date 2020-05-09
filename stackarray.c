#include <stdio.h>
#include <string.h>

#define MAX 10

struct prefix
{
    char stack[MAX][MAX], target[MAX] ;
    char temp1[2], temp2[2] ;
    char str1[MAX], str2[MAX], str3[MAX] ;
    int i, top ;
} ;
void initprefix ( struct prefix * ) ;
void setexpr ( struct prefix *, char * ) ;
void push ( struct prefix *, char * ) ;
void pop ( struct prefix *, char * ) ;
void convert ( struct prefix * );
void show ( struct prefix ) ;
void main( )
{
    struct prefix q ;
    char expr[MAX] ;
    initprefix ( &q ) ;
    printf ( "\nEnter an expression in prefix form: " ) ;
    gets ( expr ) ;
    setexpr ( &q, expr ) ;
    convert ( &q ) ;
    printf ( "\nThe Postfix expression is: " ) ;
    show ( q ) ;
    getch( ) ;
}
void initprefix ( struct prefix *p )
{
    p -> i = 0 ;
    p -> top = -1 ;
    strcpy ( p -> target, "" ) ;
}
void setexpr ( struct prefix *p, char *c )
{
    strcpy ( p -> target, c ) ;
}
void push ( struct prefix *p, char *str )
{
    if ( p -> top == MAX - 1 )
        printf ( "\nStack is full." ) ;
    else
    {
        p -> top++ ;
        strcpy ( p -> stack[p -> top], str ) ;
    }
}
void pop ( struct prefix *p, char *a )
{
    if ( p -> top == -1 )
        printf ( "\nStack  is empty." ) ;
    else
    {
        strcpy ( a, p -> stack[p -> top] ) ;
        p -> top-- ;
    }
}
void convert ( struct prefix *p )
{
    while ( p -> target[p -> i] != '\0' )
    {
if ( p -> target[p -> i] == ' ')
            p -> i++ ;
        if( p -> target[p -> i] == '%' || p -> target[p -> i] == '*' ||
            p -> target[p -> i] == '-' || p -> target[p -> i] == '+' ||
            p -> target[p -> i] == '/' || p -> target[p -> i] == '$' )
        {
            pop ( p, p -> str2 ) ;
            pop ( p, p -> str3 ) ;
            p -> temp1[0] = p -> target[ p -> i] ;
            p -> temp1[1] = '\0' ;
            strcpy ( p -> str1, p -> temp1 ) ;
            strcat ( p -> str1, p -> str3 ) ;
            strcat ( p -> str1, p -> str2 ) ;
            push ( p, p -> str1 ) ;
        }
        else
        {
            p -> temp1[0] = p -> target[p -> i] ;
            p -> temp1[1] = '\0' ;
            strcpy ( p -> temp2, p -> temp1 ) ;
            push ( p, p -> temp2 ) ;
        }
        p -> i++ ;
    }
}
void show ( struct prefix p )
{
    char *temp = p.stack[0] ;
    while ( *temp )
    {
        printf ( "%c ", *temp ) ;
        temp++ ;
    }

}
