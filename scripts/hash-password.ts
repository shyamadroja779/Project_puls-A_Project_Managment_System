import bcrypt from "bcrypt";

async function main() {
    const hashedPassword = await bcrypt.hash("1234", 10);
    console.log("HASHED PASSWORD:", hashedPassword);
}

main();
