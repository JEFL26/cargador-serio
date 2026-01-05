

CREATE DATABASE excel_loader;

CREATE TABLE file_uploads (
  id CHAR(36) PRIMARY KEY,
  original_name VARCHAR(255) NOT NULL,
  stored_name VARCHAR(255) NOT NULL,
  mime_type VARCHAR(100),
  size INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE excel_uploads (
  id CHAR(36) PRIMARY KEY,
  file_id CHAR(36) NOT NULL,
  total_sheets INT,
  total_rows INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT fk_excel_file
    FOREIGN KEY (file_id)
    REFERENCES file_uploads(id)
);

CREATE TABLE excel_sheets (
  id CHAR(36) PRIMARY KEY,
  upload_id CHAR(36) NOT NULL,
  sheet_name VARCHAR(255),
  columns JSON NOT NULL,
  rows_data JSON NOT NULL,
  row_count INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT fk_sheet_upload
    FOREIGN KEY (upload_id)
    REFERENCES excel_uploads(id)
);


CREATE INDEX idx_excel_uploads_file_id ON excel_uploads(file_id);
CREATE INDEX idx_excel_sheets_upload_id ON excel_sheets(upload_id);

