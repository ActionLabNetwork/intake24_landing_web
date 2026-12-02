---
title: Summarising data using pivot tables
description: How to turn the one-row-per-food Intake24 output into daily intakes per person with Excel pivot tables.
order: 3
---

The output has one row for each food or drink entered. Pivot tables in Excel can calculate averages per person or per day, following the steps below.

1. Select the corner of the sheet to highlight all the data.

   ![Excel export with the select-all corner and the Survey ID column header circled.](../../assets/guides/summarising-data-using-pivot-tables-1.png)

2. Select “Insert” and then “PivotTable”.

   ![The Insert tab in Excel with the PivotTable button circled.](../../assets/guides/summarising-data-using-pivot-tables-2.png)

3. Check that “Table/Range” covers all the data and that “New Worksheet” is selected. Both should be set already because you highlighted all the data. Select OK.

   ![The Create PivotTable dialog with the full table range and New Worksheet selected.](../../assets/guides/summarising-data-using-pivot-tables-3.png)

4. The pivot table has areas: rows, columns and values. You drag a field (a column of data) into an area. Fields in “Rows” group the data. For example, with the user ID field in “Rows” and the “Fat” field in “Values”, the fat values are summarised for each user.

   ![A pivot table summing fat per user ID, with User ID in Rows and Sum of fat in Values circled in the field list.](../../assets/guides/summarising-data-using-pivot-tables-4.png)

5. You can change how each field in “Values” is summarised: as a total (sum), a count, an average and so on. Use count for frequency, such as how many times alcohol was drunk, and sum for the total amount of a nutrient. To change it, select the item under Values (for example, fat), choose “Value field settings” and pick how to summarise it.

   ![The Value Field Settings dialog with Sum selected in the list of summary functions.](../../assets/guides/summarising-data-using-pivot-tables-5.png)

6. Build the table with the information you need. Drag any field you want to group by into “Rows”: for example, “User ID” and “Start time” together group all data for one user on one day. You can add many fields to “Values”, such as all nutrients, food groups and portion sizes.

   ![The PivotTable field list with User ID and Start time in Rows and nutrient sums in Values.](../../assets/guides/summarising-data-using-pivot-tables-6.png)

7. When the fields are set, open the “Design” tab. Select “Subtotals” and then “Do not Show Subtotals”. Then select “Grand Totals” and “Off for Rows and Columns”.

   ![The Design tab with the Subtotals menu open and Do not Show Subtotals highlighted.](../../assets/guides/summarising-data-using-pivot-tables-7.png)

8. Select “Report Layout” and then “Show in Tabular Form”.

   ![The Report Layout menu with Show in Tabular Form highlighted.](../../assets/guides/summarising-data-using-pivot-tables-8.png)

9. To remove the expand and collapse buttons, right-click anywhere in the pivot table and select “PivotTable Options”. On the Totals & Filters tab, untick the grand totals for rows and columns. On the Display tab, untick “Show expand/collapse buttons”.

   ![The PivotTable Options dialog with the Show expand/collapse buttons setting circled.](../../assets/guides/summarising-data-using-pivot-tables-9.png)

10. Repeat the item labels: right-click the table, select “Field Settings”, then “Layout & Print”, and tick “Repeat item labels”. Each of these steps is needed for the data to end up in the right format.

    ![The Field Settings dialog on the Layout & Print tab with Repeat item labels ticked.](../../assets/guides/summarising-data-using-pivot-tables-10.png)

11. With, for example, user ID and start time in “Rows” and some nutrients summed in “Values”, the table now gives each user's total intake of those nutrients for each day.

    ![The pivot table in tabular form listing user ID, start time and summed fat, energy and protein per row.](../../assets/guides/summarising-data-using-pivot-tables-11.png)

12. Copy the pivot table and paste it into a new worksheet with “Paste Values and Number Formatting”, so it is no longer a pivot table. If cells show `#`, double-click the right-hand edge of the column header to widen the column.

    ![The pasted values in a new sheet, with the start time column shown as hash marks until it is widened.](../../assets/guides/summarising-data-using-pivot-tables-12.png)

Each person's daily intakes are now in a format you can load into statistical software.
