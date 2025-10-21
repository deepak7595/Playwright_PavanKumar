//break
/*
for(let i=1;i<=10;i++)
{
 
    if(i==5)  // it will stop the loop when i is 5.
    {
        break;
    }
    console.log(i);
    
}
*/

//continue

for(let i=1;i<=10;i++)
    {
     
        if(i==3 ||  i==5 || i==7)
        {
            continue; // it will skip the iteration when i is 3, 5, or 7. Rest of the values will be printed.
        }
        console.log(i);
        
    }