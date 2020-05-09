# include<stdio.h>

struct student
{
int roll no; struct student *next;} *s1, *s2;
/*creation of linked list*/
List-create (struct student *S1)
{
print f (“enter roll number”) ; Scan f(“%d”, & s1®roll no.);
if (s1®roll no 1= -1) /* ‘-1’ is entered to stop*/
{
si®next (struct student*) malloc (size of (struct students));
list-create (s1®next);
}
else s1®next = NULL

}
/*display the list*/
int display list (struct sudent *s1)s
{
if (s®next l== NULL)
{
print f (“ %d \n”, s1®roll no);
display – list (s1®next)
}
}
/* function to print common elements */
common-elements (styruct student *s1, struct student * s2)
(
int flag = 0
struct student * temp s2; /* temp is to store the initial node of s2*)
print f (common elements \n);
while (s1l®next 1=NULL) /*repeat till the end of s1*/
{
while (s2®next 1=NULL)/* This loop is repeated that many times the number of nodes in s1x s2
*/
{
if (s1®roll no==s2®roll no.)
{
flag=1; print f (“%d \n”, s1®roll no.);
/*flag is set to show that an equal roll number is met*/
}
s2=s2®next;
}
s1=s1®next; s2=templ /* s2 is to be started again from beginning when s1=s1®next */
}
if (flag=0)
print f (“no common elements”)`
}
main ( )
{
s1=(struct student*) malloc (struct student));
s2=(struct student*) mulloc (size of (structstudent));
/*create the ‘s1’ list */
list-create (s1);
print f (“elements in first list \n”); display- list (s1)

print f (“enter elements to second list”);
list-create (s2); /* creating second list */
print f(“elements in second list \n”) display-list (s2);
/*printing common elements */
common-element (s1, s2)
}
