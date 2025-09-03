
package javadbconnect;
import java.sql.*;
public class JavaDBConnect {
    
    public static void main(String[] args) {
       // JDBC URL, username, and password of MySQL server
       
       String url = "jdbc:mysql://127.0.0.1:3306/itbs_db";
       //jdbc:mysql://127.0.0.1:3306/itbs_db?zeroDateTimeBehavior=CONVERT_TO_NULL [root on Default schema]
        String user = "root";
        String password = "Spu@2003";
        
        // Establish a connection
        try (Connection connection = DriverManager.getConnection(url, user, password)) {
            System.out.println("Connected to the database.");
            
            } catch (SQLException e) {
            System.out.println("Connection failed.");
            e.printStackTrace();
        }
    }
    
}
