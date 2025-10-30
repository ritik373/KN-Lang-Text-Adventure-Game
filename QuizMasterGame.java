import java.util.ArrayList;
import java.util.Collections;
import java.util.Random;
import java.util.Scanner;

// Just Saying: Player Squad - Holds player information
class Player {
    String name;
    int score;

    Player(String playerName) {
        this.name = playerName;
        this.score = 0;
    }

    void updateScore(int points) {
        this.score += points;
    }
}

// Just Saying: Question Squad - Represents a quiz question
class Question {
    String category;
    String difficulty;
    String questionText;
    String correctAnswer;

    Question(String cat, String diff, String text, String answer) {
        this.category = cat;
        this.difficulty = diff;
        this.questionText = text;
        this.correctAnswer = answer;
    }
}

// Just Saying: QuizMaster Squad - The brain of the operation
class QuizMaster {
    ArrayList<Question> questions;
    Player player;
    Scanner scanner;
    int questionsAsked;

    QuizMaster() {
        this.questions = new ArrayList<>();
        this.scanner = new Scanner(System.in);
        this.questionsAsked = 0;
    }

    // Doodle: Initialize the game with questions
    void initializeQuestions() {
        // Science Questions
        questions.add(new Question("Science", "Easy",
                "What is the chemical symbol for water?", "H2O"));
        questions.add(new Question("Science", "Easy",
                "How many planets are in our solar system?", "8"));
        questions.add(new Question("Science", "Medium",
                "What is the powerhouse of the cell?", "Mitochondria"));
        questions.add(new Question("Science", "Hard",
                "What is the speed of light in vacuum (in km/s)?", "300000"));

        // History Questions
        questions.add(new Question("History", "Easy",
                "Who was the first President of the USA?", "George Washington"));
        questions.add(new Question("History", "Medium",
                "In what year did World War II end?", "1945"));
        questions.add(new Question("History", "Medium",
                "Who invented the telephone?", "Alexander Graham Bell"));
        questions.add(new Question("History", "Hard",
                "What year did the Berlin Wall fall?", "1989"));

        // Fun Facts Questions
        questions.add(new Question("Fun Facts", "Easy",
                "What is the largest ocean on Earth?", "Pacific"));
        questions.add(new Question("Fun Facts", "Easy",
                "How many continents are there?", "7"));
        questions.add(new Question("Fun Facts", "Medium",
                "What is the smallest country in the world?", "Vatican City"));
        questions.add(new Question("Fun Facts", "Hard",
                "What is the only mammal capable of true flight?", "Bat"));
    }

    // Doodle: Choose category
    String chooseCategory() {

        System.out.println("Pick your poison, I mean... category:");
        System.out.println("1. Science (For the nerds)");
        System.out.println("2. History (For the time travelers)");
        System.out.println("3. Fun Facts (For the party people)");
        System.out.println("4. Mixed (Feeling brave?)");
        System.out.print("\nYour choice (1-4): ");

        int choice = scanner.nextInt();
        scanner.nextLine(); // consume newline

        switch (choice) {
            case 1:
                return "Science";
            case 2:
                return "History";
            case 3:
                return "Fun Facts";
            case 4:
                return "Mixed";
            default:
                System.out.println("Can't follow simple instructions? Let's go with Mixed.");
                return "Mixed";
        }
    }

    // Doodle: Choose difficulty
    String chooseDifficulty() {
        System.out.println("1. Easy (Baby steps)");
        System.out.println("2. Medium (Getting spicy)");
        System.out.println("3. Hard (Prepare for pain)");
        System.out.print("\nYour choice (1-3): ");

        int choice = scanner.nextInt();
        scanner.nextLine();

        switch (choice) {
            case 1:
                return "Easy";
            case 2:
                return "Medium";
            case 3:
                return "Hard";
            default:
                System.out.println("I'll take that as Easy. Smart move.");
                return "Easy";
        }
    }

    // Doodle: Ask a question
    void askQuestion(Question q) {
        questionsAsked++;
        System.out.println("\n" + "=".repeat(50));
        System.out.println("Question " + questionsAsked + "/10 | " +
                q.category + " | " + q.difficulty);
        System.out.println("=".repeat(50));
        System.out.println(q.questionText);
        System.out.print("\nYour answer: ");
    }

    // Doodle: Evaluate answer
    void evaluateAnswer(String userAnswer, Question q) {
        boolean isCorrect = userAnswer.trim().equalsIgnoreCase(q.correctAnswer.trim());
        int points = calculatePoints(q.difficulty, isCorrect);

        player.updateScore(points);
        commentOnAnswer(isCorrect, q.difficulty);

        if (isCorrect) {
            System.out.println("✓ Correct! +" + points + " points");
        } else {
            System.out.println("✗ Wrong! " + points + " points");
            System.out.println("The correct answer was: " + q.correctAnswer);
        }

        System.out.println("\nCurrent Score: " + player.score);
    }

    // Doodle: Calculate points based on difficulty
    int calculatePoints(String difficulty, boolean isCorrect) {
        switch (difficulty) {
            case "Easy":
                return isCorrect ? 5 : -2;
            case "Medium":
                return isCorrect ? 10 : -5;
            case "Hard":
                return isCorrect ? 15 : -7;
            default:
                return 0;
        }
    }

    // Bonus Doodle: Comment on answer with humor
    void commentOnAnswer(boolean isCorrect, String difficulty) {
        System.out.println();

        if (isCorrect) {
            String[] correctComments = {
                    "Well, someone paid attention in school!",
                    "Look at you, being all smart and stuff!",
                    "Did you Google that? Be honest.",
                    "Impressive! Even a broken clock is right twice a day.",
                    "Finally! I was starting to worry about you.",
                    "You're on fire! Should I call the fire department?"
            };
            System.out.println(correctComments[new Random().nextInt(correctComments.length)]);
        } else {
            String[] wrongComments = {
                    "Close... if we were grading on imagination.",
                    "Ouch. That hurt me more than it hurt you. Actually, no it didn't.",
                    "Did you just guess? Yeah, I can tell.",
                    "Even my toaster would've gotten that one right.",
                    "Is that your final answer? Because it's wrong.",
                    "I believe in you! Just... not for that question."
            };
            System.out.println(wrongComments[new Random().nextInt(wrongComments.length)]);
        }
    }

    // Doodle: Show final score and rank
    void showScore() {
        System.out.println("\nPlayer: " + player.name);
        System.out.println("Final Score: " + player.score + " / 150");
        System.out.println("\n" + getRank(player.score));

    }

    // Helper: Get rank based on score
    String getRank(int score) {
        if (score >= 80) {
            return " Quiz royalty has arrived!\n";
        } else if (score >= 50) {
            return " Quiz Master in training.\n" +
                    "   You're getting there. Slowly. Very slowly.";
        } else {
            return " Better luck next time, genius.\n" +
                    "   Maybe try reading a book? Just a thought.";
        }
    }

    ArrayList<Question> filterQuestions(String category, String difficulty) {
        ArrayList<Question> filtered = new ArrayList<>();

        for (Question q : questions) {
            boolean matchCategory = category.equals("Mixed") || q.category.equals(category);
            boolean matchDifficulty = q.difficulty.equals(difficulty);

            if (matchCategory && matchDifficulty) {
                filtered.add(q);
            }
        }

        return filtered;
    }

    void start() {

        String playerName = scanner.nextLine();
        player = new Player(playerName);

        System.out.println(playerName);

        initializeQuestions();

        String category = chooseCategory();
        String difficulty = chooseDifficulty();

        ArrayList<Question> gameQuestions = filterQuestions(category, difficulty);

        if (gameQuestions.size() < 10) {
            System.out.println("\nNot enough questions in that combo. I'm mixing things up");
            gameQuestions = new ArrayList<>(questions);
            Collections.shuffle(gameQuestions);
        } else {
            Collections.shuffle(gameQuestions);
        }

        System.out.println(" Game starting! Prepare yourself..");

        for (int i = 0; i < 10 && i < gameQuestions.size(); i++) {
            Question q = gameQuestions.get(i);
            askQuestion(q);
            String answer = scanner.nextLine();
            evaluateAnswer(answer, q);

            try {
                Thread.sleep(1500);
            } catch (InterruptedException e) {
                System.out.println(e);
            }
        }

        showScore();
        scanner.close();
    }
}

public class QuizMasterGame {
    public static void main(String[] args) {
        QuizMaster quiz = new QuizMaster();
        quiz.start();
    }
}