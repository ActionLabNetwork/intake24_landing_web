---
title: Dealing with missing foods
description: How to code recalls that contain foods participants reported as missing from the Intake24 food list.
order: 2
---

When a participant cannot find a food in the Intake24 food list and reports it as missing, its Intake24 food code is `MISSING`. You need to add the portion size, food group codes, food group names and nutrient codes yourself, using what the participant told you. If they gave little detail, use any earlier reports from the same person, your knowledge of commonly eaten items in the local food environment, and standard portion sizes. If a participant wrote that they left some of the food, make sure the portion size for the missing food takes this into account.

For each food you add, enter its nutrient composition code and portion size in the data. A [VLookup template](https://docs.google.com/spreadsheets/d/1gTtwXI2GQjc_SdEfIOTwBODnJZF5w8_i/edit#gid=1943954977) helps with this.

## Filtering the data to show missing foods

1. Use the filter function in Excel to select the entries where the Intake24 food code is `MISSING`.

   1. Select “Sort & Filter”, then “Filter”.

      ![Excel export with the Intake24 food code column header selected and a filter applied to the header row.](../../assets/guides/missing-foods-1.png)

   2. Select the arrow to the right of the “Intake24 food code” cell, tick the box next to “MISSING” in the drop-down list, then select “OK”.

      ![The filter drop-down for the Intake24 food code column, listing food codes with tick boxes.](../../assets/guides/missing-foods-2.png)

2. The spreadsheet now shows only the foods coded as missing.

   ![The filtered spreadsheet showing only rows whose Intake24 food code is MISSING.](../../assets/guides/missing-foods-3.png)

3. Code these foods by hand, adding the food codes and portion sizes they need.

## Adding food codes and portion sizes for missing foods

For these foods, take the same approach a nutritionist uses to code a food diary or a paper-based recall. Look up the food codes in the food composition table or database. Look up portion sizes in databases of average portion sizes for the population, by measuring (for example, when a food is reported in cups or spoons), or from the product information for packaged foods.

1. Select the “MISSING” food data and copy it into a separate sheet called “copied missing foods”.

2. In this sheet, enter the food composition code in column N, “Nutrient table code”, and the nutrient table name in column M. If the missing food is a mixed item, such as a sandwich, add extra rows for its parts.

   ![The copied missing foods sheet, with the missing food rows highlighted yellow and nutrient table codes entered in column N.](../../assets/guides/missing-foods-4.png)

3. Enter the amount eaten in column X, “Portion size (g/ml)”.

4. If you use several nutrient composition tables, use Sort & Filter to split the rows by table and save each set on its own sheet, so you can look up values from each table.

   ![Food composition data sheet with food codes and nutrient columns, ready for lookup.](../../assets/guides/missing-foods-5.png)

## Using VLookup to add nutrient data for missing foods

All the nutrient information can be added with the VLOOKUP function at the end of data cleaning. Doing it once, at the end, means you do not repeat the process. For the UK version of the system there is a VLookup template: paste the data for the missing foods into the section highlighted yellow. The nutrient data for the UK food composition codes is on the second sheet, and the formulas bring in each nutrient value and scale it to the reported portion size. For other versions of the system, keep the missing foods on one sheet and the food composition data you are using on another sheet in the same file.

1. In the first cell of the column where you want the nutrient data, type `=vlookup(`.

2. Select the column that holds the food composition code and type `,`.

3. Go to the food composition data sheet and highlight from the column with the food composition code across to the column for the nutrient you want.

4. Type `,` and then the number of the column you want to bring in, counting across from the first highlighted column.

5. Type `, FALSE)` and press Return. The cell now shows the nutrient value per 100 g of the food.

   ![A VLOOKUP formula being typed into a cell, with Excel offering TRUE (approximate match) and FALSE (exact match).](../../assets/guides/missing-foods-6.png)

6. After the VLOOKUP formula, add `/100` to get the value per gram, then `*` and select the portion size column. The cell now shows the nutrient amount for the portion eaten.

   ![The completed formula in the formula bar, with the calculated nutrient values filled down the column.](../../assets/guides/missing-foods-7.png)

The finished formula looks like this:

```
=vlookup(N:N, nutrients_UK,Food composition data A:AB,26,FALSE)/100*X5
```

- `N:N` is the column with the food composition code of the item you want to look up.
- `Food composition data` is the sheet that holds the food composition table.
- `A:AB` is the range in that sheet to search.
- `26` is the column with the value to bring in, here energy in kcal.
- `FALSE` returns exact matches only.
- `/100` gives the value per gram.
- `X5` is the cell with the portion size.

Once the first missing food has its formula, copy the row down to calculate the remaining missing foods. Repeat for each nutrient you need.
