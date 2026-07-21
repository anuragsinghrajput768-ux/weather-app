This document explains how to prepare and host the server on this machine.  
Follow the steps one by one.

---------------------------------
📦 Required Software
---------------------------------
Make sure the following are installed:

1. MySQL Server 8.0.42
   - Used for backend database
   - Check:
     mysql --version

2. Node.js 20.19.3
   - Runs the backend server
   - Check:
     node --version

3. npm (comes with Node.js)
   - Installs Node packages
   - Check:
     npm --version

4. cURL 7.81.0
   - Used for API requests
   - Check:
     curl --version
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

---------------------------------
🔧 Installation Commands
---------------------------------
# Update system
sudo apt update && sudo apt upgrade -y

# Install MySQL
sudo apt install mysql-server=8.0.42-0ubuntu0.22.04.2 -y

# Install Node.js (if missing)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Install curl
sudo apt install curl=7.81.0-1ubuntu1.21 -y

# Install nano editor
sudo apt install nano -y

---------------------------------
⚙️ Configure MySQL for Remote Access
---------------------------------
1. Open MySQL config file:
   sudo nano /etc/mysql/mysql.conf.d/mysqld.cnf

2. Find this line:
   bind-address = 127.0.0.1

   Change it to:
   bind-address = 0.0.0.0
   (or use your server’s private/public IP)

3. Restart MySQL:
   sudo systemctl restart mysql

---------------------------------
Database Setup
---------------------------------
1. Login to MySQL:
   mysql -u root -p

2. Create required databases:
   CREATE DATABASE ast_db;
   CREATE DATABASE clixxo;

3. Create a remote user and give permissions:
   CREATE USER 'root'@'160.187.234.98' IDENTIFIED BY 'clixxo@123';   //set password 
   GRANT ALL PRIVILEGES ON ast_db.* TO 'root'@'160.187.234.98';   //change with local ip
   GRANT ALL PRIVILEGES ON clixxo.* TO 'root'@'160.187.234.98';
   FLUSH PRIVILEGES;

---------------------------------
Run the Server
---------------------------------
1. Go to the project folder:
   cd /home/clixxo/server/

2. Start the server for testing:
   npm run start
   (If it runs without errors → continue)

3. Run the server in the background:
   nohup node server.js &

4. Exit the terminal:
   exit