@echo off
echo Stopping MySQL 8.0 Server...
"D:\mysql-server\mysql-8.0.39-winx64\bin\mysqladmin.exe" -u root shutdown
echo MySQL 8.0 Server stopped cleanly.
