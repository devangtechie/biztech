# Hostinger Deployment Guide
## Deploying Next.js 14 + MySQL 8.0 on Hostinger

Yeh complete step-by-step process hai website ko Hostinger par live karne ke liye.

---

### Method A: Hostinger VPS (Recommended for Best Performance)

Hostinger VPS (KVM 1 ya KVM 2 - Ubuntu 22.04 / 24.04 LTS) par Next.js + MySQL sabse best chalta hai.

#### Step 1: Connect to Server via SSH
Terminal ya PuTTY se apne server me login karein:
```bash
ssh root@YOUR_HOSTINGER_SERVER_IP
```

---

#### Step 2: Install Node.js 20, MySQL 8.0, Nginx & Git
Server par zaroori software install karein:
```bash
# Update packages
sudo apt update && sudo apt upgrade -y

# Install Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs git nginx mysql-server certbot python3-certbot-nginx

# Verify versions
node -v    # v20.x
npm -v
mysql --version
```

---

#### Step 3: MySQL Database Setup & Import Data
1. MySQL secure karein aur database banayein:
```bash
sudo mysql
```

2. MySQL prompt ke andar yeh commands chalayein:
```sql
CREATE DATABASE biztech CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'biztech_user'@'localhost' IDENTIFIED BY 'StrongHostingerPassword2026!';
GRANT ALL PRIVILEGES ON biztech.* TO 'biztech_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

3. Local machine se `biztech_production.sql` file server par upload karein (SCP ya FileZilla se):
```bash
# Local terminal se (Windows PowerShell):
scp D:\my\biztech\biztech_production.sql root@YOUR_SERVER_IP:/root/
```

4. Server par data import karein:
```bash
mysql -u biztech_user -pStrongHostingerPassword2026! biztech < /root/biztech_production.sql
```
*(Ab aapka 153 laptops ka live data server ke MySQL me load ho gaya!)*

---

#### Step 4: Clone Code & Configure Environment
```bash
# PM2 install karein (process manager taaki website 24/7 chalti rahe)
sudo npm install -g pm2

# Project directory banayein
mkdir -p /var/www/biztech
cd /var/www/biztech

# Git repo clone karein (ya FileZilla se code upload karein)
git clone https://github.com/YOUR_USERNAME/biztech.git .

# Packages install karein
npm install

# .env file setup karein
nano .env
```

`.env` me ye values daalein:
```ini
DATABASE_URL="mysql://biztech_user:StrongHostingerPassword2026!@localhost:3306/biztech"
MYSQL_DATABASE_URL="mysql://biztech_user:StrongHostingerPassword2026!@localhost:3306/biztech"
NEXT_PUBLIC_APP_URL="https://yourdomain.com"
NODE_ENV="production"
PORT=3000

JWT_SECRET="generate-a-strong-random-jwt-secret-key-32-chars-min"
DATA_ENCRYPTION_KEY="0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef"

# Razorpay Live Credentials
NEXT_PUBLIC_RAZORPAY_KEY_ID="rzp_live_XXXXXXXXXXXX"
RAZORPAY_KEY_ID="rzp_live_XXXXXXXXXXXX"
RAZORPAY_KEY_SECRET="YourRazorpaySecret"
RAZORPAY_WEBHOOK_SECRET="YourWebhookSecret"

ADMIN_NOTIFICATION_EMAIL="support@yourdomain.com"
ADMIN_NOTIFICATION_PHONE="+918920829542"
```

---

#### Step 5: Build Project & Start PM2
```bash
# Prisma client generate karein
npx prisma generate

# Production build banayein
npm run build

# PM2 se 24/7 background me start karein
pm2 start npm --name "biztech" -- start -- -p 3000

# Server reboot hone par auto-start ho
pm2 save
pm2 startup
```

---

#### Step 6: Configure Nginx (Reverse Proxy to Port 3000)
1. Nginx config file banayein:
```bash
sudo nano /etc/nginx/sites-available/biztech
```

2. Yeh paste karein (replace `yourdomain.com` with client's actual domain):
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

3. Enable karein aur Nginx restart karein:
```bash
sudo ln -s /etc/nginx/sites-available/biztech /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

---

#### Step 7: Domain DNS & Free SSL Certificate (HTTPS)
1. **Hostinger DNS Zone** me jaakar:
   * **A Record:** `@` points to `YOUR_SERVER_IP`
   * **CNAME Record:** `www` points to `@`
2. Server terminal par free SSL lagayein (Certbot):
```bash
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```
Certbot automated HTTPS redirect enable kar dega. Website par green lock aa jayega!

---

### Summary Checklist for Going Live

1. [x] Local MySQL 8.0 export ready: `D:\my\biztech\biztech_production.sql`
2. [ ] Client se Hostinger Server IP aur Domain DNS access lein
3. [ ] Server par Node 20, MySQL 8.0 aur Nginx install karein
4. [ ] `biztech_production.sql` import karein
5. [ ] Project clone karke `npm run build` aur `pm2 start` karein
6. [ ] Nginx reverse proxy + Certbot SSL activate karein
7. [ ] Client ko [CLIENT_HANDOVER.md](file:///D:/my/biztech/CLIENT_HANDOVER.md) file hand over karein
