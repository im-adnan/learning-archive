/**
 * C program to Sum two matrices
 */

#include <stdio.h>

#define SIZE 3 // Size of the matrix

int main()
{
    int A[SIZE][SIZE]; // Matrix 1
    int B[SIZE][SIZE]; // Matrix 2
    int C[SIZE][SIZE]; // Resultant matrix

    int r, c, i, sum;


    /* Input elements in first matrix from user */
    printf("Enter elements in matrix A\n");
    for(r=0; r<SIZE; r++)
    {
        for(c=0; c<SIZE; c++)
        {
            scanf("%d", &A[r][c]);
        }
    }

    /* Input elements in second matrix from user */
    printf("\nEnter elements in matrix B\n");
    for(r=0; r<SIZE; r++)
    {
        for(c=0; c<SIZE; c++)
        {
            scanf("%d", &B[r][c]);
        }
    }

    /*
     * Multiply both matrices A*B
     */
    for(r=0; r<SIZE; r++)
    {
        for(c=0; c<SIZE; c++)
        {
            sum = 0;
            /*
             * Multiply row of first matrix to column of second matrix
             * and store sum of product of elements in sum.
             */
            for(i=0; i<SIZE; i++)
            {
                sum += A[r][i] * B[i][c];
            }

            C[r][c] = sum;
        }
    }

    /* Print product of the matrices */
    printf("\nProduct of matrix A * B = \n");
    for(r=0; r<SIZE; r++)
    {
        for(c=0; c<SIZE; c++)
        {
            printf("%d ", C[r][c
                   ]);
        }
        printf("\n");
    }

    return 0;
}

