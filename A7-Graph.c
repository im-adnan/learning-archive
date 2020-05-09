#include<stdio.h>
#include<stdlib.h>
struct list
{
int vertex;
struct list *next;
};

void AdjacencyMatrix();
void AdjacencyList();
void insert(int v1,int v2);

int number_of_edges, i, j, v;
int edges[20][2], matrix[6][6];
struct list *array[6], *temp, *p;

void main()
{
printf("\n Enter number of edges : ");
scanf("%d",&number_of_edges);
for(i=0; i<number_of_edges; i++)
{
printf("\n Enter an edge (u,v) : ");
scanf("%d%d",&edges[i][0],&edges[i][1]);
}
AdjacencyMatrix();
AdjacencyList();
}

void AdjacencyMatrix()
{
/* Matrix initialization */
for(i=0;i<6;i++)
{
for(j=0;j<6;j++)
{
matrix[i][j] = 0;
}
}
/* Generate adjacency matrix from the inputed graph */
for(v=0;v<6;v++)
{
for(i=0; i<number_of_edges; i++)
{ 
    
if(edges[i][0] == v)
matrix[v][edges[i][1]] = 1;
if(edges[i][1] == v)
matrix[v][edges[i][0]] = 1;
}
}
/* Print the Matrix after calculation */
printf("\n Adjacency Matrix \n");
for(i=0;i<6;i++)
{
for(j=0;j<6;j++)
{
printf(" %d",matrix[i][j]);
}
printf("\n");
}
}

/* Function to print the Adjacency List of the graph given above */
void AdjacencyList()
{
/* Initialize the list with NULL value */
for(i=0;i<6;i++)
array[i] = NULL;
/* Generate adjacency list from the inputed graph */
for(v=0;v<6;v++)
{
for(i=0; i<number_of_edges; i++)
{
if(edges[i][0] == v)
insert(v,edges[i][1]);
if(edges[i][1] == v)
insert(v,edges[i][0]);
}
}
/* Print the List after calculation */
printf("\n Adjacency List");
for(i=0;i<6;i++)
{
temp = array[i];
printf("\n For Vertex %d : ",i);
while(temp != NULL)
{
printf("\t%d",temp->vertex);
temp = temp->next;
}
}
}

/* Function to insert value dynamically */
void insert(int v1,int v2)
{
if(array[v1] == NULL)
{
array[v1]=(struct list *) malloc(sizeof(struct list));
array[v1]->vertex = v2;
array[v1]->next = NULL;
}
else
{
p=(struct list *) malloc(sizeof(struct list));
p->vertex = v2;
p->next = NULL;
temp=array[v1];
while(temp->next != NULL)
temp = temp->next;
temp->next = p;
}
}