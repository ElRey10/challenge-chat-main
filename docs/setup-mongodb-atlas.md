# MongoDB Atlas Setup for n8n Chat Demo

This guide will help you set up MongoDB Atlas (cloud MongoDB) to work with your hosted n8n instance.

## 1. Create a MongoDB Atlas Account

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Sign up for a free account (the free tier is sufficient for this demo)

## 2. Create a Cluster

1. After signing in, click **"Build a Database"**
2. Choose the **FREE** tier (M0 Sandbox)
3. Select your preferred cloud provider and region (choose one close to your n8n instance for better performance)
4. Name your cluster (e.g., `n8n-chat-demo`)
5. Click **"Create"**

## 3. Set up Database Access (Create User)

1. Go to **Database Access** in the left sidebar
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication
4. Create a user:
   - Username: `n8n_user`
   - Password: Generate a secure password or create your own
   - **Important**: Save this password, you'll need it for the connection string
5. Under **Database User Privileges**, select **"Read and write to any database"**
6. Click **"Add User"**

## 4. Configure Network Access (Whitelist n8n IP)

This is the most important step for security!

1. Go to **Network Access** in the left sidebar
2. Click **"Add IP Address"**
3. Add your n8n instance IP:
   - IP Address: `54.147.84.163`
   - Comment: `n8n Trimble instance`
4. Click **"Confirm"**

**Note**: The IP might take a few minutes to propagate.

## 5. Get Your Connection String

1. Go to **Database** in the left sidebar
2. Click **"Connect"** on your cluster
3. Choose **"Connect your application"**
4. Select:
   - Driver: **Node.js**
   - Version: **4.1 or later**
5. Copy the connection string. It will look like:
   ```
   mongodb+srv://<username>:<password>@cluster-name.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

## 6. Prepare the Connection String for n8n

Replace the placeholders in your connection string:

1. Replace `<username>` with `n8n_user` (or your chosen username)
2. Replace `<password>` with the password you created
3. Add the database name before the `?` in the URL

Your final connection string should look like:
```
mongodb+srv://n8n_user:YourSecurePassword@cluster-name.xxxxx.mongodb.net/n8n_chat_demo?retryWrites=true&w=majority
```

## 7. Configure n8n MongoDB Credentials

1. In your n8n instance, go to **Settings → Credentials**
2. Add a new **MongoDB** credential
3. Configuration:
   - **Configuration Type**: `Connection String`
   - **Connection String**: Paste your prepared connection string from step 6
   - **Database**: `n8n_chat_demo`
   - **Use TLS**: Leave OFF (Atlas handles TLS automatically in the connection string)
4. Click **"Save"**
5. Test the connection

## 8. Common Issues and Solutions

### Connection Timeout
- Ensure the IP `54.147.84.163` is correctly whitelisted
- Wait 2-3 minutes after adding the IP for it to propagate
- Check that your password doesn't contain special characters that need URL encoding

### Authentication Failed
- Double-check username and password
- Ensure you're using the database user credentials, not your MongoDB Atlas account credentials
- Make sure the user has the correct permissions

### Network Error
- Verify the cluster is in the "Running" state
- Check that you're using the correct connection string format (mongodb+srv://)
- Ensure your n8n instance can make outbound connections on port 27017

## 9. Import and Test the Workflow

1. Import the `workflows/unified-mongodb.json` workflow
2. Update all MongoDB nodes to use your new Atlas credential
3. Execute the workflow and test with the curl commands

## Security Best Practices

1. **Never** use `0.0.0.0/0` (allow all IPs) in production
2. Regularly rotate your database passwords
3. Use database users with minimal required permissions
4. Consider upgrading to a paid tier for additional security features like:
   - Encryption at rest
   - Audit logs
   - Private endpoints

## Optional: Create the Database and Collections

MongoDB Atlas will automatically create the database and collections when you first write data. However, if you want to create them manually:

1. In Atlas, click **"Browse Collections"**
2. Click **"Add My Own Data"**
3. Create database: `n8n_chat`
4. Create collections:
   - `threads`
   - `connections`
