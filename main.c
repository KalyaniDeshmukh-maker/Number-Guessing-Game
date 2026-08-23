#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main() {
    int randomNumber;
    int guessed_no;
    int no_of_attempts = 0;
    

    // Seed the random number generator
    srand(time(NULL));

    // Generate a random number between 1 and 100
    randomNumber = (rand() % 100) + 1;

    do { 
        printf("enter your Guess: ");
        scanf("%d", &guessed_no);
    
        if (guessed_no > randomNumber)
        { 
            printf("I am smaller\n");
            sleep(3);
        }
        else if(guessed_no < randomNumber)
        {
            printf("I am bigger\n");
            sleep(3);
        }
        else{
            printf("congrats!\n");
            sleep(3);
        } no_of_attempts++;
    }
         while (guessed_no != randomNumber && no_of_attempts < 10 );
         if (guessed_no != randomNumber)
         {
            printf("OPPS! you lost your chance!");
             printf("The random no was %d\n", randomNumber);

           
         }   
           

          
            
             return 0;

}