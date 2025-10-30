// Just Saying: Welcome to "The Escape from KNNX Labs"
// A Text Adventure Game in KN-Lang

// Just Saying: Player Squad - Tracks hero stats and acts
Squad Player {
    Quark name = "Unnamed Hero";
    Quark inventory = [];
    Quark currentRoom = "Entrance";
    Quark isAlive = True;
    Quark hasEscaped = False;

    Doodle pickUp(item) {
        this.inventory.push(item);
        Print("You picked up the " + item + ". Confidence level +10.");
    }

    Doodle showInventory() {
        If (this.inventory.length === 0) {
            Print("Your pockets are emptier than a programmer's social calendar.");
        } else {
            Print("Inventory: " + this.inventory.join(", "));
        }
    }

    Doodle hasItem(item) {
        return this.inventory.includes(item);
    }

    Doodle removeItem(item) {
        Quark index = this.inventory.indexOf(item);
        If (index > -1) {
            this.inventory.splice(index, 1);
        }
    }

    Doodle move(direction) {
        return direction;
    }
}

// Just Saying: Room Squad - Defines locations and their mysteries
Squad Room {
    Quark name;
    Quark description;
    Quark items = [];
    Quark exits = {};
    Quark locked = False;
    Quark keyRequired = "";
    Quark puzzleSolved = False;
    Quark isExit = False;

    Doodle showDetails() {
      
        Print(this.description);
        
        If (this.items.length > 0) {
            Print("\nItems here: " + this.items.join(", "));
        } else {
            Print("\nIt's empty... suspiciously empty.");
        }

        Print("\nExits: " + Object.keys(this.exits).join(", "));
    }

    Doodle interact(player) {
        // Just Saying: Override in specific rooms for puzzles
        Print("Nothing special happens. Maybe try picking up items?");
    }

    Doodle removeItem(item) {
        Quark index = this.items.indexOf(item);
        If (index > -1) {
            this.items.splice(index, 1);
        }
    }
}


Squad GameManager {
    Quark rooms = {};
    Quark player = new Player();
    
    Doodle startGame() {
    
   
        Print("\nYou wake up in a mysterious facility...");
        Print("Your mission: Find your way out!");
        Print("\nCommands: go <direction>, pick <item>, use <item>, inventory, look, help, quit");
      
        this.setupRooms();
        this.player.currentRoom = "Entrance";
        
        SpinCycle (this.player.isAlive && !this.player.hasEscaped) {
            Quark currentRoomObj = this.rooms[this.player.currentRoom];
            currentRoomObj.showDetails();
            
            Quark command = prompt("\n>> ").toLowerCase().trim();
            this.handleCommand(command);
        }

        If (this.player.hasEscaped) {
            Print("\n🎉 CONGRATULATIONS! You've escaped KNNX Labs!");
           
        }
    }

    Doodle handleCommand(command) {
        Quark parts = command.split(" ");
        Quark act = parts[0];
        Quark target = parts.slice(1).join(" ");

        If (act === "go") {
            this.movePlayer(target);
        } else If (act === "pick" || act === "take") {
            this.pickUpItem(target);
        } else If (act === "use") {
            this.useItem(target);
        } else If (act === "inventory" || act === "inv" || act === "i") {
            this.player.showInventory();
        } else If (act === "look" || act === "l") {
            Print("You look around carefully...");
        } else If (act === "help" || act === "h") {
            this.showHelp();
        } else If (act === "quit" || act === "exit") {
            Print("Giving up already? Fine. See you later!");
            this.player.isAlive = False;
        } else {
            Quark responses = [
                "That command is as useful as a chocolate teapot.",
                "I don't understand '" + command + "'. Have you tried typing real words?",
                "Error 404: Command not found. Try 'help' instead.",
                "Your command skills need work. Type 'help' for assistance.",
                "The universe doesn't understand '" + command + "'. Neither do I."
            ];
            Print(responses[Math.floor(Math.random() * responses.length)]);
        }
    }

    Doodle showHelp() {
        Print("\n=== HELP ===");
        Print("go <direction> - Move to another room (north, south, east, west)");
        Print("pick <item> - Pick up an item");
        Print("use <item> - Use an item from your inventory");

        Print("inventory (or inv, i) - Check your items");


        Print("look (or l) - Look around the current room");
        Print("help (or h) - Show this help message");



        Print("quit - Give up and exit the game");
    }

    Doodle movePlayer(direction) {
        Quark currentRoomObj = this.rooms[this.player.currentRoom];
        Quark nextRoom = currentRoomObj.exits[direction];

        If (!nextRoom) {
            Print("You can't go that way. Are you trying to walk through walls?");
            return;
        }

        Quark nextRoomObj = this.rooms[nextRoom];

        If (nextRoomObj.locked) {
            If (this.player.hasItem(nextRoomObj.keyRequired)) {
                Print("You use the " + nextRoomObj.keyRequired + " to unlock the way!");
                nextRoomObj.locked = False;
                this.player.currentRoom = nextRoom;
            } else {
                Print("The way is locked! You need: " + nextRoomObj.keyRequired);
            }
        } else {
            this.player.currentRoom = nextRoom;
            If (nextRoomObj.isExit) {
                this.player.hasEscaped = True;
            }
        }
    }

    Doodle pickUpItem(itemName) {
        Quark currentRoomObj = this.rooms[this.player.currentRoom];
        
        If (currentRoomObj.items.includes(itemName)) {
            this.player.pickUp(itemName);
            currentRoomObj.removeItem(itemName);
        } else {
            Print("There's no '" + itemName + "' here. Are you hallucinating?");
        }
    }

    Doodle useItem(itemName) {
        If (!this.player.hasItem(itemName)) {
            Print("You don't have that item. Check your inventory!");
            return;
        }

        Quark currentRoomObj = this.rooms[this.player.currentRoom];
        Quark roomName = this.player.currentRoom;

        // Just Saying: Puzzle solutions
        If (roomName === "Server Room" && itemName === "cooling fan") {
            If (!currentRoomObj.puzzleSolved) {
                Print("\nYou install the cooling fan. The servers purr with satisfact!");
                Print("A hidden compartment opens, revealing a security badge!");
                currentRoomObj.items.push("security badge");
                currentRoomObj.puzzleSolved = True;
                this.player.removeItem(itemName);
            } else {
                Print("The servers are already cool. Unlike you.");
            }
        } else If (roomName === "Security Station" && itemName === "coffee mug") {
            Print("\nYou examine the coffee mug closely...");
            Print("There's a number scribbled on the bottom: 1337");
            Print("Hmm... that might be useful somewhere!");
        } else If (roomName === "Control Room" && itemName === "security badge") {
            If (!currentRoomObj.puzzleSolved) {
                Print("\nYou swipe the security badge. The console springs to life!");
                Print("A friendly voice asks: 'Please enter access code:'");
                Quark code = prompt("Enter code: ");
                
                If (code === "1337") {
                    Print("\n✓ ACCESS GRANTED! The exit door unlocks with a satisfying click!");
                    this.rooms["Exit"].locked = False;
                    currentRoomObj.puzzleSolved = True;
                } else {
                    Print("\n✗ INVALID CODE! The console mocks you silently.");
                }
            } else {
                Print("The console is already unlocked. The exit awaits!");
            }
        } else {
            Print("You can't use that here. Try somewhere else!");
        }
    }

    Doodle setupRooms() {
        // Just Saying: Room 1 - Entrance
        Quark entrance = new Room();
        entrance.name = "Entrance Hall";
        entrance.description = "A white room with flickering lights. Someone left in a hurry.\nDoorways lead north and east.";
        entrance.items = ["coffee mug"];
        entrance.exits = { "north": "Server Room", "east": "Cafeteria" };
        this.rooms["Entrance"] = entrance;

        // Just Saying: Room 2 - Server Room (Puzzle 1)
        Quark serverRoom = new Room();
        serverRoom.name = "Server Room";
        serverRoom.description = "Rows of servers hum angrily. It's HOT in here!\nThe machines look like they need cooling. Exit south.";
        serverRoom.items = [];
        serverRoom.exits = { "south": "Entrance", "east": "Lab" };
        this.rooms["Server Room"] = serverRoom;

        // Just Saying: Room 3 - Cafeteria
        Quark cafeteria = new Room();
        cafeteria.name = "Cafeteria";
        cafeteria.description = "Tables covered in stale donuts and empty energy drinks.\nA door leads west, and another north.";
        cafeteria.items = ["cooling fan"];
        cafeteria.exits = { "west": "Entrance", "north": "Lab" };
        this.rooms["Cafeteria"] = cafeteria;

        // Just Saying: Room 4 - Lab
        Quark lab = new Room();
        lab.name = "Research Lab";
        lab.description = "Beakers, papers, and mysterious devices everywhere.\nA large door to the north requires security clearance. Exits: south, west, east.";
        lab.items = ["rusty key"];
        lab.exits = { "south": "Cafeteria", "west": "Server Room", "north": "Security Station", "east": "Storage" };
        this.rooms["Lab"] = lab;

        // Just Saying: Room 5 - Security Station
        Quark security = new Room();
        security.name = "Security Station";
        security.description = "Monitors show empty hallways. A locked door leads to the Control Room.\nThe door has a keyhole. Exits: south, north.";
        security.locked = False;
        security.exits = { "south": "Lab", "north": "Control Room" };
        this.rooms["Security Station"] = security;

        // Just Saying: Room 6 - Storage (has key for Control Room)
        Quark storage = new Room();
        storage.name = "Storage Closet";
        storage.description = "Dusty shelves filled with forgotten supplies.\nExit: west.";
        storage.items = ["master key"];
        storage.exits = { "west": "Lab" };
        this.rooms["Storage"] = storage;

        // Just Saying: Room 7 - Control Room (Puzzle 2)
        Quark controlRoom = new Room();
        controlRoom.name = "Control Room";
        controlRoom.description = "The facility's nerve center. A console awaits input.\nA massive exit door looms to the north. Exit: south.";
        controlRoom.exits = { "south": "Security Station", "north": "Exit" };
        this.rooms["Control Room"] = controlRoom;

        // Just Saying: Room 8 - Exit (Victory!)
        Quark exit = new Room();
        exit.name = "EXIT";
        exit.description = "Fresh air! Freedom! The outside world beckons!";
        exit.locked = True;
        exit.keyRequired = "access granted";
        exit.isExit = True;
        exit.exits = {};
        this.rooms["Exit"] = exit;
    }
}

// Just Saying: Helper function to print with style
function Print(text) {
    console.log(text);
}

function Input(promptText) {
    return prompt(promptText);
}

function SpinCycle(condition) {
    return condition;
}

function if(condition) {
    return condition;
}

// Just Saying: START THE ADVENTURE!
Quark game = new GameManager();
game.startGame();















