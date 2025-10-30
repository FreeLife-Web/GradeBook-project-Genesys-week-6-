let interns = [
     {
        name: "Alice",
        scores: [90, 85, 92, 88, 95]
    },

    {
        name: "Wisdom",
        scores: [49, 89, 28, 90, 30]
    },

    {
        name: "Collins",
        scores: [55, 89, 20, 91, 50]
    },

       {
        name: "Emeka",
        scores: [45,  59,  36, 99, 67]
    },

    {
        name: "Paul",
        scores: [88, 92, 85, 87, 90]
    },

    {
        name: "Mary",
        scores: [75, 78, 80, 77, 81]
    }
]


    function calculateAverage(scoresArray) {
  
    if (scoresArray.length === 0) {
        return 0;
    }

    let sum = 0;

    for (const score of scoresArray) {
        sum += score;
    }

   
    return sum / scoresArray.length;
}

interns.forEach(intern => {

    const averageScore = calculateAverage(intern.scores);

   
    console.log(`${intern.name}'s average score is: ${averageScore.toFixed(2)}`);
});




